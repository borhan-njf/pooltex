<template>
  <div class="tasks">
    <img
      src="@/assets/images/task-robot.webp"
      alt="robot"
      class="w-[220px] object-cover mx-auto"
    />
    <div class="texts text-white flex flex-col max-w-70 mx-auto items-center">
      <p class="text-center">Tasks</p>
      <div class="text-center">Complete task and gets rewards.</div>
    </div>

    <ul class="items">
      <li class="flex items-center justify-between px-4 py-5">
        <div class="flex items-center gap-3">
          <div class="coins">
            <img src="@/assets/images/coin.png" alt="coin" />
            <span class="text-[14px] font-bold text-white">+500</span>
          </div>
          <p>Like this tweet</p>
        </div>
        <button class="go-btn">GO</button>
      </li>
      <li class="flex items-center justify-between px-4 py-5">
        <div class="flex items-center gap-3">
          <div class="coins">
            <img src="@/assets/images/coin.png" alt="coin" />
            <span class="text-[14px] font-bold text-white">+500</span>
          </div>
          <p>Like this tweet</p>
        </div>
        <button class="go-btn">GO</button>
      </li>
    </ul>
  </div>
</template>

<style lang="scss" scoped>
.tasks {
  display: flex;
  flex-direction: column;
}
.texts {
  p {
    font-size: 44px;
    font-weight: 900;
  }
}
.items {
  margin-top: 30px;
  li {
    background: linear-gradient(
      90deg,
      rgba(14, 112, 191, 0.4) 0%,
      rgba(50, 245, 240, 0.4) 100%
    );
    color: white;
    border: 1px solid #24e6f3cc;
    margin-bottom: 12px;
    border-radius: 12px;
    p {
      font-weight: 700;
    }
    .coins {
      img {
        width: 30px;
        height: 30px;
        object-fit: cover;
      }
      background: #181c5dcc;
      padding: 5px 10px 5px 4px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      gap: 2px;
    }
  }
}
.go-btn {
  width: 90px;
  height: 45px;
  background: linear-gradient(90deg, #191813 -0.01%, #6c655b 100.01%);
  background-blend-mode: multiply;
  font-weight: 700;
  border-radius: 100px;
  color: white;
}
</style>
