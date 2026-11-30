<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import {
  branchPages,
  detectBranch,
  readBranchCookie,
  setBranchCookie,
  type Branch
} from '../branchRoutes'

const route = useRoute()
const { theme } = useData()
const root = ref<HTMLElement | null>(null)
const branch = ref<Branch | null>(null)

const items = computed(() => {
  if (branch.value) return branchPages[branch.value]
  return []
})

function setBranch(value: Branch) {
  branch.value = value
  setBranchCookie(value)
}

function isActive(link: string) {
  return route.path === link || route.path.startsWith(link)
}

function moveAfterMarker() {
  nextTick(() => {
    if (!root.value) return

    const marker = (theme.value as { branchSidebarAfter?: string }).branchSidebarAfter
    if (!marker) return

    const sidebarNav = root.value.closest('#VPSidebarNav')
    if (!sidebarNav) return

    const markerGroup = Array.from(sidebarNav.querySelectorAll(':scope > .group'))
      .find((group) => group.textContent?.trim().startsWith(marker))

    if (markerGroup) {
      markerGroup.insertAdjacentElement('afterend', root.value)
    }
  })
}

watch(() => route.path, (path) => {
  const routeBranch = detectBranch(path)
  if (routeBranch) setBranch(routeBranch)
  else if (
    path.includes('/get-started/') ||
    path.includes('/disconnecting-from-internet/') ||
    path.includes('/checking-firmware-version/') ||
    path.includes('/updating-to-23.0.1/') ||
    path.includes('/choosing-your-entrypoint/')
  ) {
    branch.value = null
  }
  else if (
    path.includes('/using-90dns-on-pico-w/')
  ) {
    const saved = readBranchCookie()
    if (saved) branch.value = saved
  }
})

watch(branch, moveAfterMarker)

onMounted(() => {
  if (route.path.includes('smilebasic')) setBranch('smilebasic')
  else if (route.path.includes('civswitch')) setBranch('civswitch')
  else if (
    route.path.includes('/get-started/') ||
    route.path.includes('/disconnecting-from-internet/') ||
    route.path.includes('/checking-firmware-version/') ||
    route.path.includes('/choosing-your-entrypoint/')
  ) {
    branch.value = null
  }
  else {
    const saved = readBranchCookie()
    if (saved) branch.value = saved
  }
  moveAfterMarker()
})
</script>

<template>
  <div v-if="branch" ref="root" class="branch-sidebar">
    <div
      v-for="item in items"
      :key="item.link"
      class="VPSidebarItem level-1 is-link"
      :class="{ 'is-active': isActive(item.link) }"
    >
      <div class="item">
        <div class="indicator" />
        <a class="link" :href="item.link">
          <p class="text">{{ item.text }}</p>
        </a>
      </div>
    </div>
  </div>
</template>
