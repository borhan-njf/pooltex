<script lang="ts" setup>
import { LeenkBtnBoard, TabContentBoard } from ".";
</script>
<template>
  <div class="sci-fi-container">
    <span class="sci-fi-label">Leenk:</span>
    <div class="sci-fi-border"></div>

    <div class="sci-fi-bg"></div>

    <div class="sci-fi-content">
      <slot></slot>
    </div>

    <div class="sci-fi-tab-content">
      <TabContentBoard>
        <slot name="tab"></slot>
      </TabContentBoard>
    </div>

    <div class="sci-fi-indicator-content">
      <slot name="indicators">
        <div class="indicator-default-box"></div>
        <div class="indicator-default-box"></div>
        <div class="indicator-default-box"></div>
      </slot>
    </div>
  </div>
  <LeenkBtnBoard />
</template>

<style lang="scss" scoped>
$sci-fi-indicator-color: #33a9b8;

.sci-fi-container {
  position: relative;
  height: 58px;
  color: white;
  .sci-fi-label {
    position: absolute;
    z-index: 100;
    color: #3bd3ed;
    font-size: 14px;
    left: 20px;
    top: 10px;
    font-weight: bold;
  }
}

.sci-fi-border {
  --chamfer-size: 16px;
  padding: 4px;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, #3041ac 0%, #41bede 100%);
  clip-path: polygon(
    var(--chamfer-size) 0%,
    calc(100% - var(--chamfer-size)) 0%,
    100% var(--chamfer-size),
    100% calc(100% - var(--chamfer-size)),
    calc(100% - var(--chamfer-size)) 100%,
    var(--chamfer-size) 100%,
    0% calc(100% - var(--chamfer-size)),
    0% var(--chamfer-size)
  );
}

.sci-fi-bg {
  position: absolute;
  top: 7px;
  left: 5px;
  width: calc(100% - 10px);
  height: calc(100% - 12px);
  background: linear-gradient(
    90deg,
    #1c1765 -0.01%,
    #1b286b 28%,
    #19547c 82%,
    #196482 100.01%
  );
  clip-path: polygon(
    0% 25%,
    4% 0%,
    35% 0%,
    40% 15%,
    55% 15%,
    60% 0%,
    96% 0%,
    100% 25%,
    100% 75%,
    96% 100%,
    4% 100%,
    0% 75%
  );
}

.sci-fi-content {
  position: absolute;
  top: 15px;
  left: 25px;
  right: 80px;
  bottom: 15px;
  padding: 5px;
}

.sci-fi-tab-content {
  position: absolute;
  top: 0;
  left: 40%;
  width: 15%;
  height: 15%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sci-fi-indicator-content {
  position: absolute;
  top: 30%;
  right: 20px;
  transform: translateY(-50%);
  display: flex;
  gap: 6px;
}

.indicator-default-box {
  width: 10px;
  height: 10px;
  background-color: $sci-fi-indicator-color;
  opacity: 0.6;
}
</style>
