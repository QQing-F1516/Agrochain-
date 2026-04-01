<template>
  <div id="app">
    <MainLayout>
      <router-view />
    </MainLayout>
  </div>
</template>
  
  <script>
import MainLayout from "@/components/Layout/MainLayout.vue";

export default {
  name: "App",
  components: {
    MainLayout,
  },
};
</script>
  
  <style>
body {
  background-color: #fffcfc;
}
</style>