<script lang="ts" setup>
import { useRoute } from "vue-router";
import { routes } from "./footer-routes-config";

const route = useRoute();
</script>

<template>
  <footer class="footer">
    <router-link
      v-for="item in routes"
      :key="item.id"
      :to="{ name: item.routeName }"
      :class="`link-wrapper ${item.routeName === route.name ? 'selected' : ''}`"
    >
      <component :is="item.component" />
      <span>{{ item.label }}</span>
    </router-link>
  </footer>
</template>

<style lang="scss" scoped>
.footer {
  flex-shrink: 0;
  margin-top: auto;
  color: #fff;
  height: 80px;
  border: 5px solid transparent;
  border-radius: 20px;
  background: linear-gradient(90deg, #17165b 0%, #165474 100%) padding-box,
    linear-gradient(90deg, #4644d1 0%, #3fbada 100%) border-box;
  background-clip: padding-box, border-box;
  background-origin: border-box;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 6px;
  gap: 8px;
  z-index: 10;
  .link-wrapper {
    font-size: 10px;
    font-weight: 500;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    flex: 1;
    height: 100%;
    &.selected {
      background: linear-gradient(270deg, #4644d1 0%, #3fbada 100%);
      border-radius: 12px;
    }
  }
}
</style>
