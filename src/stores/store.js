import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const usePortalStore = defineStore('portal', () => {
  const portals = ref({
    'portal1': { key: 1, x: 0, y: 0, zoom: 0, pageId: null, pageName: '', customName: '',isSet: false },
    'portal2': { key: 2, x: 0, y: 0, zoom: 0, pageId: null, pageName: '', customName: '',isSet: false },
    'portal3': { key: 3, x: 0, y: 0, zoom: 0, pageId: null, pageName: '', customName: '',isSet: false },
    'portal4': { key: 4, x: 0, y: 0, zoom: 0, pageId: null, pageName: '', customName: '',isSet: false },
    'portal5': { key: 5, x: 0, y: 0, zoom: 0, pageId: null, pageName: '', customName: '',isSet: false }  })

  const previousViewport = ref(null)
  const canGoBack = ref(false)

const allPortalsEmpty = computed(() => {
  return Object.values(portals.value).every(portal => !portal.isSet)
})

  // Set portal with current viewport data
  function setPortal(portalKey, data) {
    if (!data.x || !data.y || !data.zoom || !data.pageId || !data.pageName) {
      showToast("Error setting up viewpoint", true)
      return
    }

    portals.value[portalKey].x = data.x
    portals.value[portalKey].y = data.y
    portals.value[portalKey].zoom = data.zoom
    portals.value[portalKey].pageId = data.pageId
    portals.value[portalKey].pageName = data.pageName
    portals.value[portalKey].isSet = true

    savePortalsToStorage()
  }

  // Clear portal
  function clearPortal(portalKey) {
    portals.value[portalKey].x = 0
    portals.value[portalKey].y = 0
    portals.value[portalKey].zoom = 0
    portals.value[portalKey].pageId = null
    portals.value[portalKey].pageName = ''
    portals.value[portalKey].isSet = false
    portals.value[portalKey].customName = ''

    savePortalsToStorage()
  }

  // Request to set portal (sends message to plugin code)
  function requestSetPortal(portalKey) {
    parent.postMessage({ 
      pluginMessage: { 
        type: 'set-portal', 
        portalKey: portalKey 
      } 
    }, '*')
  }

  async function requestJumpToPortal(portalKey) {
    // Store current viewport as "previous" before jumping
      const currentViewport = await requestCurrentViewport()
      previousViewport.value = currentViewport
      canGoBack.value = true
      
      // Then jump
      parent.postMessage({ 
        pluginMessage: { type: 'jump-to-portal', portalKey } 
      }, '*')
  }

  // Show toast message
  function showToast(message, isError = false, msgDuration = 4000) {
    parent.postMessage({
      pluginMessage: { 
        type: "toast", 
        message: message, 
        options: { error: isError, timeout: msgDuration }
      }
    }, "*")
  }

  // Save portals to plugin storage
  function savePortalsToStorage() {
    parent.postMessage({ 
      pluginMessage: { 
        type: 'set-storage-portals',
        portals: JSON.parse(JSON.stringify(portals.value)) // Convert reactive object to plain object
      }
    }, '*')
  }

  // Initialize portals from plugin storage
  function initializePortals() {
    parent.postMessage({ 
      pluginMessage: { 
        type: 'get-storage-portals'
      }
    }, '*')
  }

  // Handle storage response from plugin
  function handleStoragePortals(data) {
    if (data && data.portals) {
      // Update portals with stored data

      Object.keys(data.portals).forEach(key => {
        if (portals.value[key]) {
          Object.assign(portals.value[key], data.portals[key])
        }
      })
    }
  }

  // Handle portal update from plugin code
  function handlePortalUpdate(data) {
    if (data && data.portals) {
      portals.value = data.portals
    }
  }

  function requestCurrentViewport() {
  return new Promise((resolve) => {
    window.currentViewportResolve = resolve
    parent.postMessage({ 
      pluginMessage: { type: 'get-current-viewport' } 
    }, '*')
  })
}

function requestJumpToPrevious() {
  parent.postMessage({
    pluginMessage: { type: 'back-to-previous' }
  }, '*')
}

function handleBackStateChanged(canBack) {
  canGoBack.value = canBack
}

function handleCurrentViewport(data) {
  if (window.currentViewportResolve) {
    window.currentViewportResolve(data.viewport)
    delete window.currentViewportResolve
  }
}

  
function renamePortal(portalKey, newName) {
  portals.value[portalKey].customName = newName.trim()
  savePortalsToStorage()
}

const isMac = ref(navigator.userAgent.toUpperCase().indexOf('MAC') >= 0)

  return {
    // State
    portals,
    allPortalsEmpty,

    isMac,
    canGoBack,
    
    // Actions
    setPortal,
    clearPortal,
    requestSetPortal,
    requestJumpToPortal,
    showToast,
    savePortalsToStorage,
    initializePortals,
    handleStoragePortals,
    handlePortalUpdate,
    handleCurrentViewport,
    requestJumpToPrevious,
    handleBackStateChanged,
    renamePortal
  }
})