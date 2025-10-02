<script setup lang="ts">
//@ts-ignore
import { ThreedotsIcon } from "@/components/icons";
</script>

<template>
  <header class="header pb-4">
    <div class="header-item">
      <button class="cancel-btn">Cancel</button>
    </div>
    <span class="header-item font-bold">Pooltex</span>
    <div class="header-item">
      <button class="three-dots-btn">
        <ThreedotsIcon />
      </button>
    </div>
  </header>
</template>

<style lang="scss" scoped>
$textColor: #326aa6;

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: $textColor;
  .header-item {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
  }
  .three-dots-btn {
    margin-left: auto;
    border: 1.5px solid $textColor;
    border-radius: 50%;
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .cancel-btn {
    margin-right: auto;
    font-weight: 500;
  }
}
</style>
