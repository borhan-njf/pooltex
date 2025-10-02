<template>
  <div class="flex items-center relative -top-1.5 w-[85%] left-1 mx-auto">
    <div class="trapezoid-button-container flex-1">
      <button class="trapezoid-button">Burn</button>
    </div>
    <div class="trapezoid-button-container generate flex-1">
      <button class="trapezoid-button">Generate</button>
    </div>
  </div>
</template>

<script lang="ts" setup>
defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
});

defineEmits(["click"]);
</script>

<style scoped>
.trapezoid-button-container {
  position: relative;
}

.trapezoid-button-container::before {
  content: "";
  position: absolute;
  top: -3px;
  left: -3px;
  right: -3px;
  bottom: -3px;
  background: #ff3c3c;
  clip-path: polygon(0% 0%, 100% 0%, 85% 100%, 15% 100%);
}

.trapezoid-button-container.generate::before {
  background: #00ff26;
  clip-path: polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%);
}

.trapezoid-button {
  width: 100%;
  position: relative;
  display: block;
  /* padding: 2px 0px; */
  color: white;
  font-family: sans-serif;
  font-size: 12px;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  border: none;
  cursor: pointer;
  background: linear-gradient(to bottom, #d62828, #9d0208);
  clip-path: polygon(0% 0%, 100% 0%, 85% 100%, 15% 100%);
}

.generate .trapezoid-button {
  background: linear-gradient(270deg, #00ff26 0%, #16860a 100.01%);
  clip-path: polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%);
}

/* Optional: A simple hover effect */
.trapezoid-button:hover {
  background: linear-gradient(to bottom, #e04444, #b81d1d);
}

.generate .trapezoid-button:hover {
  background: linear-gradient(to bottom, #08f82c, #1a990c);
}
</style>
