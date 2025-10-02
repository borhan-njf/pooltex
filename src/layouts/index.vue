<script setup lang="ts">
import { Footer, Header } from ".";
</script>

<template>
  <div class="layout max-w-lg mx-auto">
    <Header />
    <main class="main">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<style lang="scss" scoped>
.layout {
  padding: 16px 16px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100dvh;
  background-image: url("@/assets/images/bg.webp");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  box-sizing: border-box;
  .main {
    flex: 1;
    height: 100%;
  }
}
</style>
