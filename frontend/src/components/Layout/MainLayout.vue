<template>
  <div class="main-layout">
    <!-- 导航栏 -->
    <Navbar />

    <!-- 主要内容区域 -->
    <main class="main-content">
      <slot />
    </main>

    <!-- 页脚 -->
    <Footer />
  </div>
</template>
  
<script>
import Navbar from "./Navbar.vue";
import Footer from "./Footer.vue";

export default {
  name: "MainLayout",
  components: {
    Navbar,
    Footer
  },
};
</script>
  
<style scoped>
.main-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}
</style>