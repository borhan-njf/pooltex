<template>
  <div class="status">
    <div class="texts text-white flex flex-col max-w-70 mx-auto items-center">
      <p class="text-center">Collection</p>
      <div class="text-center">Total generated links:56</div>
    </div>

    <ul class="items">
      <li class="flex items-center justify-between px-4 py-5">
        <p class="flex items-center text-[20px] text-white">
          0x95...1d165CC4BAfe5
        </p>
        <button class="copy-btn">Copy</button>
      </li>
      <li class="flex items-center justify-between px-4 py-5">
        <p class="flex items-center text-[20px] text-white">
          0x95...1d165CC4BAfe5
        </p>
        <button class="copy-btn">Copy</button>
      </li>
    </ul>
  </div>
</template>
<style lang="scss" scoped>
.texts {
  p {
    font-size: 44px;
    font-weight: 900;
  }
}
.items {
  margin-top: 60px;
  li {
    background: linear-gradient(
      90deg,
      rgba(14, 112, 191, 0.4) 0%,
      rgba(50, 245, 240, 0.4) 100%
    );

    border: 1px solid #24e6f3cc;
    margin-bottom: 12px;
    border-radius: 12px;
    p {
      font-weight: 700;
    }
  }
}
.copy-btn {
  width: 90px;
  height: 45px;
  background: linear-gradient(90deg, #191813 -0.01%, #6c655b 100.01%);
  background-blend-mode: multiply;
  font-weight: 700;
  border-radius: 100px;
  color: white;
}
</style>
