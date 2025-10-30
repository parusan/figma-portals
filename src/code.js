

let portals = {
  portal1: { key: 1, x: 0, y: 0, zoom: 0, pageId: null, pageName: '', customName: '',isSet: false },
  portal2: { key: 2, x: 0, y: 0, zoom: 0, pageId: null, pageName: '', customName: '',isSet: false },
  portal3: { key: 3, x: 0, y: 0, zoom: 0, pageId: null, pageName: '', customName: '',isSet: false },
  portal4: { key: 4, x: 0, y: 0, zoom: 0, pageId: null, pageName: '', customName: '',isSet: false },
  portal5: { key: 5, x: 0, y: 0, zoom: 0, pageId: null, pageName: '', customName: '',isSet: false }
};

function uuid() {
  const timestamp = Date.now().toString(36);
  const randomPart1 = Math.random().toString(36).substr(2, 9);
  const randomPart2 = Math.random().toString(36).substr(2, 9);
  const randomPart3 = Math.random().toString(36).substr(2, 9);
  
  return `${timestamp}-${randomPart1}-${randomPart2}-${randomPart3}`;
}

let lastViewport = null;
let fileId = '';
let portalsKey = '';
let lastViewportKey = '';

let portalsLoaded = false;

// Load portals from client storage
async function loadPortals() {
  if (!portalsLoaded) {
    const stored = await figma.clientStorage.getAsync(portalsKey);
    console.log(stored)
    if (stored) {
      // Use Object.assign instead of spread operator for compatibility
      portals = Object.assign(portals, stored);
    }
    portalsLoaded = true;
  }

}

// Save portals to client storage
async function savePortals() {
  await figma.clientStorage.setAsync(portalsKey, portals);
}

// Get current viewport state
function getCurrentViewport() {
  const viewport = figma.viewport.center;
  const zoom = figma.viewport.zoom;
  const page = figma.currentPage;
  
  return {
    x: viewport.x,
    y: viewport.y,
    zoom: zoom,
    pageId: page.id,
    pageName: page.name
  };
}

// Move to specific portal coordinates and page (fast, no animation)
async function jumpToPortal(portalKey) {
  const portal = portals[portalKey];
  
  if (!portal.isSet) {
    figma.notify(`Portal ${portal.key === 0 ? 10 : portal.key} not set`, { error: true });
    return;
  }
  
  lastViewport = getCurrentViewport();
  await figma.clientStorage.setAsync(lastViewportKey, lastViewport);

  // Check if target page exists
  if (portal.pageId) {
    const targetPage = figma.root.findChild(page => page.id === portal.pageId && page.type === 'PAGE');
    if (!targetPage) {
      figma.notify(`Page "${portal.pageName}" no longer exists`, { error: true });
      return;
    }
    
    // Switch page if needed
    if (figma.currentPage.id !== portal.pageId) {
      figma.currentPage = targetPage;
    }
  }
  
  // Set viewport (fast, no animation)
  figma.viewport.zoom = portal.zoom;
  figma.viewport.center = { x: portal.x, y: portal.y };
  
  const pageInfo = portal.pageName ? ` on ${portal.pageName}` : '';
  figma.notify(`Jumped to Portal ${portal.key === 0 ? 10 : portal.key}${pageInfo}`);
  if (figma.ui) {
  figma.ui.postMessage({
    type: 'back-state-changed',
    canGoBack: true
  });
}
}

// Set portal to current viewport
async function setPortal(portalKey) {
  const currentView = getCurrentViewport();
  const portal = portals[portalKey];
  
  // Update portal data
  portal.x = currentView.x;
  portal.y = currentView.y;
  portal.zoom = currentView.zoom;
  portal.pageId = currentView.pageId;
  portal.pageName = currentView.pageName;
  portal.isSet = true;
  portal.customName = '';
  
  // Save to storage
  await savePortals();
  
  // Update UI if open
  if (figma.ui) {
    figma.ui.postMessage({
      type: 'portals-updated',
      portals: portals
    });
  }
  
  const pageInfo = currentView.pageName ? ` on ${currentView.pageName}` : '';
  figma.notify(`Portal ${portal.key === 0 ? 10 : portal.key} set${pageInfo} (${Math.round(currentView.zoom * 100)}%)`);
}

// Clear specific portal
async function clearPortal(portalKey) {
  const portal = portals[portalKey];

  portal.x = 0;
  portal.y = 0;
  portal.zoom = 0;
  portal.pageId = null;
  portal.pageName = '';
  portal.isSet = false;
  portal.customName = '';
  
  await savePortals();
  
  // Update UI if open
  if (figma.ui) {
    figma.ui.postMessage({
      type: 'portals-updated',
      portals: portals
    });
  }
  
  figma.notify(`Portal ${portal.key === 0 ? 10 : portal.key} cleared`);
}

// Initialize plugin
async function init() {

  fileId = figma.root.getPluginData("fileId");
  console.log('id', fileId)
  if (!fileId) {
    fileId = uuid();
    figma.root.setPluginData("fileId", fileId);
  }
  portalsKey = `portals_${fileId}`;
  lastViewportKey = `lastViewport_${fileId}`;

  await loadPortals();

   const storedLastViewport = await figma.clientStorage.getAsync(lastViewportKey);

  // Show UI
  figma.showUI(__html__, { 
    width: 260, 
    height: 220,
    themeColors: true 
  });
  
  // Send current portals to UI
  figma.ui.postMessage({
    type: 'portals-updated',
    portals: portals
  });

  figma.ui.postMessage({
    type: 'back-state-changed',
    canGoBack: !!storedLastViewport
  });

}

// Handle messages from UI
figma.ui.onmessage = async (msg) => {
  switch (msg.type) {
    case 'set-portal':
      await setPortal(msg.portalKey);
      break;
    
    case 'jump-to-portal':
      await jumpToPortal(msg.portalKey);
      break;
    
    case 'clear-portal':
      await clearPortal(msg.portalKey);
      break;
    
    case 'get-storage-portals':
      figma.ui.postMessage({
        type: 'storage-portals',
        portals: portals
      });
      break;
    
    case 'set-storage-portals':
      portals = msg.portals;
      await savePortals();
      break;
    
    case 'close':
      figma.closePlugin();
      break;

    case 'get-current-viewport':
      const currentViewport = getCurrentViewport();
      figma.ui.postMessage({
        type: 'current-viewport',
        viewport: currentViewport
      });
      break;

    case 'back-to-previous':
      const storedLastViewport = await figma.clientStorage.getAsync(lastViewportKey);
        if (storedLastViewport) {
        await jumpToCoordinates(storedLastViewport);
        
        // Clear the back state
        lastViewport = null;
        await figma.clientStorage.deleteAsync(lastViewportKey);
        
        // Notify UI that back is no longer available
        if (figma.ui) {
          figma.ui.postMessage({
            type: 'back-state-changed',
            canGoBack: false
          });
        }
      } else {
        figma.notify('No previous position to return to');
      }
      break;
    }
};

// Handle direct commands from menu
figma.on('run', async ({ command }) => {

  fileId = figma.root.getPluginData("fileId");
  if (!fileId) {
    fileId = uuid();
    figma.root.setPluginData("fileId", fileId);
  }
  portalsKey = `portals_${fileId}`;
  lastViewportKey = `lastViewport_${fileId}`;


  await loadPortals();
  
  // Handle jump portal commands with explicit if statements
  if (command === 'jump-portal-1') {
    const portal = portals.portal1;
    if (!portal.isSet) {
      await setPortal('portal1');
    } else {
      await jumpToPortal('portal1');
    }
    return;
  }
  
  if (command === 'jump-portal-2') {
    const portal = portals.portal2;
    if (!portal.isSet) {
      await setPortal('portal2');
    } else {
      await jumpToPortal('portal2');
    }
    return;
  }
  
  if (command === 'jump-portal-3') {
    const portal = portals.portal3;
    if (!portal.isSet) {
      await setPortal('portal3');
    } else {
      await jumpToPortal('portal3');
    }
    return;
  }
  
  if (command === 'jump-portal-4') {
    const portal = portals.portal4;
    if (!portal.isSet) {
      await setPortal('portal4');
    } else {
      await jumpToPortal('portal4');
    }
    return;
  }
  
  if (command === 'jump-portal-5') {
    const portal = portals.portal5;
    if (!portal.isSet) {
      await setPortal('portal5');
    } else {
      await jumpToPortal('portal5');
    }
    return;
  }
  
  if (command === 'back-to-previous') {
    const storedLastViewport = await figma.clientStorage.getAsync(lastViewportKey);
    

    if (storedLastViewport) {
      await jumpToCoordinates(storedLastViewport);
      
      // Clear the back state
      lastViewport = null;
      await figma.clientStorage.deleteAsync(lastViewportKey);
      
      // Notify UI that back is no longer available
      if (figma.ui) {
        figma.ui.postMessage({
          type: 'back-state-changed',
          canGoBack: false
        });
      }
    } else {
      figma.notify('No previous position to return to');
    }
    return;
  }

  // Show panel command or default
  if (command === 'show-panel' || !command) {
    init();
  }
});

async function jumpToCoordinates(viewport) {
  // Switch page if needed
  if (viewport.pageId && figma.currentPage.id !== viewport.pageId) {
    const targetPage = figma.root.findChild(page => page.id === viewport.pageId);
    if (targetPage) {
      figma.currentPage = targetPage;
    }
  }
  
  // Set viewport
  figma.viewport.zoom = viewport.zoom;
  figma.viewport.center = { x: viewport.x, y: viewport.y };
  
  figma.notify('Returned to previous position');
}

// Initialize plugin
init();