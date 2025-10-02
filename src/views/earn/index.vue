<script setup lang="ts">
import {
  LeenkBoard,
  PoolBoard,
  TexBoard,
  BurnBoard,
  GenerateBoard,
  GetCodeBoard,
  GetCodeBtn,
  SubmitCodeBtn,
} from "./components";
</script>

<template>
  <div class="earn">
    <div class="pool-board">
      <PoolBoard />
    </div>
    <div class="x-board mt-10 w-full">
      <TexBoard />
      <div class="leenk-board flex-[3]">
        <LeenkBoard />
      </div>
    </div>
    <div class="get-code-board w-full mt-14">
      <GetCodeBoard />
    </div>
    <div class="robot-image">
      <img
        src="@/assets/images/robot.webp"
        alt="robot"
        class="w-[175px] h-[220px] object-cover"
      />
      <img
        src="@/assets/images/robot-shadow.png"
        alt="robot-shadow"
        class="shadow"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.earn {
  padding-top: 16px;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  .x-board {
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }
  .leenk-board {
    position: relative;
    .burn {
      position: absolute;
      left: 16px;
      top: 45px;
    }
    .generate {
      position: absolute;
      right: 14px;
      top: 45px;
    }
  }
  .get-code-board {
    position: relative;
    .get-code-btn {
      position: absolute;
      top: 19px;
      left: 16px;
    }
    .submit-btn {
      position: absolute;
      right: 40px;
      top: 70px;
    }
  }
  .robot-image {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: auto;
    position: relative;
    top: 25px;
    .shadow {
      margin-top: -30px;
    }
  }
}
</style>
