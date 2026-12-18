<script setup>
import { onMounted, watch } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()

// VitePress 会自动展开当前页所属分组并加 is-active，但不会把侧边栏滚到该项。
// 本项目分组多、侧栏很长，激活项常常在屏幕外，看起来就像"菜单没展开"。
// 这里在路由切换/首次加载后，把激活项滚到侧栏可视区中央。
function revealActive() {
  // 折叠状态由 VitePress 的 watchPostEffect 计算，DOM 更新后再滚；
  // 激活项尚未出现时分帧重试几次（最多约 5 帧），避免偶发抓不到。
  let tries = 0
  const tryScroll = () => {
    const sidebar = document.querySelector('.VPSidebar')
    const active = sidebar?.querySelector('.VPSidebarItem.is-active > .item')
    if (!active) {
      if (++tries < 5) requestAnimationFrame(tryScroll)
      return
    }
    const containerRect = sidebar.getBoundingClientRect()
    const activeRect = active.getBoundingClientRect()
    // 相对滚动条当前位置，把激活项中心对齐到容器中心
    const delta =
      activeRect.top -
      containerRect.top -
      sidebar.clientHeight / 2 +
      activeRect.height / 2
    sidebar.scrollTo({ top: sidebar.scrollTop + delta, behavior: 'smooth' })
  }
  requestAnimationFrame(tryScroll)
}

onMounted(revealActive)
watch(() => route.path, revealActive)
</script>

<template></template>
