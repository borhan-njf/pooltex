<template>
  <div class="status">
    <div class="texts text-white flex flex-col max-w-70 mx-auto items-center">
      <p class="text-center">Friends</p>
      <div class="text-center">
        Generate link and invite your friends For each referral, you will
        receive 1% of the pool amount.
      </div>
    </div>

    <ul class="items">
      <li class="flex items-center justify-between px-4 py-3">
        <span class="flex items-center text-white font-bold"> @UserID </span>
        <div class="coins">
          <img src="@/assets/images/coin.png" alt="coin" />
          <span class="text-[14px] font-bold text-white">+500</span>
        </div>
      </li>
      <li class="flex items-center justify-between px-4 py-3">
        <span class="flex items-center text-white font-bold"> @UserID </span>
        <div class="coins">
          <img src="@/assets/images/coin.png" alt="coin" />
          <span class="text-[14px] font-bold text-white">+500</span>
        </div>
      </li>
      <li class="flex items-center justify-between px-4 py-3">
        <span class="flex items-center text-white font-bold"> @UserID </span>
        <div class="coins">
          <img src="@/assets/images/coin.png" alt="coin" />
          <span class="text-[14px] font-bold text-white">+500</span>
        </div>
      </li>
      <li class="flex items-center justify-between px-4 py-3">
        <span class="flex items-center text-white font-bold"> @UserID </span>
        <div class="coins">
          <img src="@/assets/images/coin.png" alt="coin" />
          <span class="text-[14px] font-bold text-white">+500</span>
        </div>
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
  background: #05a2c6cc;
  border: 1px solid #24e6f3cc;
  border-radius: 12px;
  li {
    &:not(:last-of-type) {
      border-bottom: 1px solid #24e6f3cc;
    }
  }
}
.coins {
  img {
    width: 30px;
    height: 30px;
    object-fit: cover;
  }
  background: #16273699;
  padding: 5px 10px 5px 4px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 2px;
}
</style>
