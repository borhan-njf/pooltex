<template>
  <div class="relative get-code-wrapper">
    <img
      src="@/assets/images/IMPORT_CODE.webp"
      alt="import-code"
      class="w-full h-24"
    />
    <div class="Get_code_border">
      <button class="Get_code">Get Code</button>
    </div>
    <input type="text" placeholder="I M P O R T  C O D E" />
    <div class="submit-code-border">
      <button class="submit-code-btn">Submit Code</button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
// .get-code-wrapper {
//   background-image: url("@/assets/images/IMPORT_CODE.webp");
//   background-size: contain;
//   background-position: center;
//   background-repeat: no-repeat;
//   height: 6rem;
//   width: 100%;
// }
.Get_code_border {
  clip-path: polygon(
    30% 0%,
    70% 0%,
    100% 30%,
    100% 70%,
    70% 100%,
    30% 100%,
    0% 70%,
    0% 30%
  );
  background: #463fd1;
  position: absolute;
  top: 18px;
  left: 18px;
  height: 55px;
  width: 62px;
  padding: 1px;
}
.Get_code {
  clip-path: polygon(
    30% 0%,
    70% 0%,
    100% 30%,
    100% 70%,
    70% 100%,
    30% 100%,
    0% 70%,
    0% 30%
  );
  background: #3bd3ed;
  color: #2a3ebc;
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 12px;
}
input {
  font-family: "AlarmClock";
  color: #3bd3ed;
  position: absolute;
  top: 50%;
  right: 40%;
  transform: translate(50%, -50%);
  font-size: 18px;
  outline: none;
  border: 0;
}
.submit-code-border {
  clip-path: polygon(0% 0%, 100% 0%, 85% 100%, 15% 100%);
  background: #41bdde;
  padding: 2px;
  width: 180px;
  height: 35px;
  position: absolute;
  right: 35px;
  bottom: -10px;
  .submit-code-btn {
    background: linear-gradient(90deg, #171a5b -0.01%, #154f73 100%);
    color: white;
    clip-path: polygon(0% 0%, 100% 0%, 85% 100%, 15% 100%);
    width: 100%;
    height: 100%;
  }
}
@media all and (min-width: 451px) {
  .Get_code_border {
    left: 22px;
    width: 85px;
  }
  .submit-code-border {
    right: 50px;
  }
}
</style>
