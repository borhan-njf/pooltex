<template>
  <div class="status">
    <div class="texts text-white flex flex-col max-w-70 mx-auto items-center">
      <p class="text-center">Status</p>
      <div class="text-center">
        93% of the shares will be distributed among the users.
      </div>
    </div>

    <ul class="items">
      <li class="flex items-center gap-6 px-4 py-5">
        <img src="@/assets/images/status/arrow.webp" alt="Total_share" />
        <div class="flex items-center text-[20px] font-bold text-white">
          <span>Total share:</span>
          <span>2500</span>
        </div>
      </li>
      <li class="flex items-center gap-6 px-4 py-5">
        <img src="@/assets/images/status/bank.webp" alt="Bank_Status" />
        <div class="flex items-center text-[20px] font-bold text-white">
          <span>Bank status:</span>
          <span>2500</span>
        </div>
      </li>
      <li class="flex items-center gap-6 px-4 py-5">
        <img src="@/assets/images/status/group.webp" alt="Total_users" />
        <div class="flex items-center text-[20px] font-bold text-white">
          <span>Total users:</span>
          <span>2500</span>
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
  li {
    background: linear-gradient(
      90deg,
      rgba(23, 34, 95, 0.4) 0%,
      rgba(22, 79, 115, 0.4) 100%
    );
    border: 1px solid #24e6f3cc;
    margin-bottom: 12px;
    border-radius: 12px;
    img {
      width: 60px;
      height: 60px;
      object-fit: cover;
    }
  }
}
</style>
