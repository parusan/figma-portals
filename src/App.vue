<template>
  <div class="portal-container overflow-y-auto text-figma-text">
    <div class="flex flex-col gap-0 text-xs p-1 ">
      <div class="font-bold flex flex-row gap-2 items-center p-2">
          <Button 
            variant="secondary" :iconOnly="true" size="S"
              @click="portalStore.requestJumpToPrevious()" :disabled="!portalStore.canGoBack"
          >
            <ArrowLeft class="size-3"></ArrowLeft>
        </Button>
        <h1>Navigate between portals</h1>

      </div>

      <div v-if="portalStore.allPortalsEmpty" class="w-full p-2 h-36">
        <div class="w-full h-full p-2 rounded-lg bg-figma-bg-secondary text-figma-text flex flex-col items-center justify-center gap-2">
          <div class="text-sm">No portals set</div>
          <div>Save views as portals to jump between them.</div>
          <div class="flex flex-row gap-1 items-center text-xs text-figma-text-secondary opacity-80 block group-hover:hidden ">
            <span>Use</span>
            <div class="rounded-md bg-figma-bg border border-figma-border-secondary text-figma-text-secondary py-0.5 px-1">
              <span v-if="portalStore.isMac">⌘+/</span>
              <span v-else>Ctrl+/</span>
            </div>
            <span>p1 to 5</span>
             <div class="rounded-md bg-figma-bg border border-figma-border-secondary  text-figma-text-secondary py-0.5 px-1">
              <span>↵</span>
            </div>
            <span>to add or switch</span>
          </div>
          <Button 
              variant="primary"  size="S"
              @click.stop="portalStore.requestSetPortal('portal1')"
            >
              Add a portal to this view
          </Button>
        </div>  

      </div>

      <div 
        v-for="(portal, portalKey) in portalStore.portals" 
        :key="portalKey"
        class="w-full flex flex-row items-center gap-2 bg-figma-bg text-sm p-2 pl-4 h-8 transition-colors rounded-md group relative"
        :class="[portal.isSet ? 'cursor-pointer text-figma-text hover:bg-figma-bg-secondary' : 'text-figma-text-secondary']"
        @click="portal.isSet ? portalStore.requestJumpToPortal(portalKey) : null"
      >
          <SquareDashed class="size-5 text-figma-text-secondary" v-if="!portal.isSet"></SquareDashed>
          <Scan class="size-5 text-figma-text-brand" v-if="portal.isSet"></Scan>
          <div class="flex flex-row gap-1 items-center size-5 justify-center shrink-0 rounded-full" :class="portal.isSet ? 'bg-figma-bg-brand-tertiary text-figma-text-brand': 'bg-figma-bg-secondary text-figma-text-secondary'">
            <div :class="portal.isSet? 'font-bold': ''">{{ portal.key === 0 ? '0' : portal.key }}</div>
          </div>
        <div class="flex-1 w-4 flex flex-row itemns-center text-xxs gap-1 text-figma-text-secondary">
          <template v-if="portal.isSet" class="w-full">

              <input 
              v-if="editingPortal === portalKey"
              v-model="tempName"
              @blur="saveName(portalKey)"
              @keyup.enter="saveName(portalKey)"
              @keyup.escape="cancelEdit()"
              class="outline-none p-1 text-figma-text bg-figma-bg-secondary"
              ref="nameInput"
            />
            <div v-else-if="portal.customName" 
            @dblclick="startEdit(portalKey, portal.customName || `Portal ${portal.key}`)"
            class="w-full text-xxs text-figma-text-secondary truncate">
                    {{ portal.customName }}
              </div>
             <div v-else="portal.customName" 
            @dblclick="startEdit(portalKey, portal.customName || `Portal ${portal.key}`)"
            class="w-full  text-xxs text-figma-text-secondary truncate">
                    {{ portal.pageName }}
                  /
                    {{ Math.round(portal.zoom * 100) }}% 
              </div>

          </template>
          <template v-else>
            <div class="portal-not-set">Not set</div>
          </template>
          <template v-else>
            <div class="portal-not-set">Not set</div>
          </template>
        </div>
          <div class="flex flex-row gap-1 items-center text-xs text-figma-text-secondary opacity-80 block group-hover:hidden " v-if="!pluginHasFocus">
            <div class="rounded-md bg-figma-bg border border-figma-border-secondary text-figma-text-secondary py-0.5 px-1">
              <span v-if="portalStore.isMac">⌘+/</span>
              <span v-else>Ctrl+/</span>
            </div>
            <span>p{{ portal.key === 0 ? '0' : portal.key }}</span>
             <div class="rounded-md bg-figma-bg border border-figma-border-secondary  text-figma-text-secondary py-0.5 px-1">
              <span>↵</span>
            </div>
          </div>
        
        
        <div class="portal-actions hidden group-hover:block transitions absolute right-2" v-if="editingPortal !== portalKey">
          <template v-if="portal.isSet">
            <Button 
              variant="secondary" :iconOnly="true" size="S"
              @click.stop="handleClearPortal(portalKey)"
            >
              <X class="size-3"></X>
          </Button>
          </template>
          <template v-else>
            <Button 
              variant="secondary"  size="S"
              @click.stop="portalStore.requestSetPortal(portalKey)"
            >
              Add portal
          </Button>
            
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref, nextTick, computed } from 'vue'
import { usePortalStore } from '@/stores/store'
import { DoorClosed, DoorOpen, MoveRight, SquareDashed, X, Scan, ArrowLeft } from 'lucide-vue-next'
import Button from "@/components/Button.vue"

const portalStore = usePortalStore()

const pluginHasFocus = ref(false)

const editingPortal = ref(null)
const tempName = ref('')
const nameInput = ref(null)

// Clear portal with confirmation
function handleClearPortal(portalKey) {
  if (confirm('Clear this portal?')) {
    portalStore.clearPortal(portalKey)
  }
}

// Handle messages from plugin code
function handlePluginMessage(event) {
  const msg = event.data.pluginMessage
  
  switch (msg.type) {
    case 'portals-updated':
      portalStore.handlePortalUpdate(msg)
      break
      
    case 'storage-portals':
      portalStore.handleStoragePortals(msg)
      break
      
    case 'portal-set':
      portalStore.setPortal(msg.portalKey, msg.data)
      break

    case 'current-viewport':
    portalStore.handleCurrentViewport(msg)
    break

    case 'back-state-changed':
      portalStore.handleBackStateChanged(msg.canGoBack)
      break
  }
}

async function startEdit(portalKey, currentName) {
  editingPortal.value = portalKey
  tempName.value = currentName  
  await nextTick()
  if (nameInput.value) {
    nameInput.value[0].focus()
    nameInput.value[0].select()
  }
}

// Save portal name
function saveName(portalKey) {
  if (tempName.value.trim()) {
    portalStore.renamePortal(portalKey, tempName.value)
  }
  editingPortal.value = null
}

// Cancel editing
function cancelEdit() {
  editingPortal.value = null
  tempName.value = ''
}


onMounted(() => {
  // Listen for messages from plugin code
  window.addEventListener('message', handlePluginMessage)
  
  // Initialize portals from storage
  portalStore.initializePortals()


  // Focus stuff
  const handleFocus = () => {
    pluginHasFocus.value = true
  }
  
  // Plugin loses focus (user clicked on Figma canvas)
  const handleBlur = () => {
    pluginHasFocus.value = false
  }
  
  window.addEventListener('focus', handleFocus)
  window.addEventListener('blur', handleBlur)
  
  onUnmounted(() => {
    window.removeEventListener('focus', handleFocus)
    window.removeEventListener('blur', handleBlur)
  })


})

onUnmounted(() => {
  window.removeEventListener('message', handlePluginMessage)
})
</script>