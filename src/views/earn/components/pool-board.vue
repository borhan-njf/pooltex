<template>
  <div class="clipped-input-border">
    <div class="clipped-input-container">
      <div class="flex items-center gap-1 relative -top-1">
        <div class="icon">P</div>
        <label for="pool-input">ool:</label>
      </div>
      <input type="text" id="pool-input" name="pool-input" class="text-left" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.clipped-input-border {
  --chamfer-size: 16px; /* Controls the size of the clipped corners */

  padding: 4px; /* This padding creates the border thickness */
  background: linear-gradient(90deg, #3041ac 0%, #41bede 100%);

  /* 8-point polygon for the octagonal shape */
  clip-path: polygon(
    /* Top-left chamfer */ var(--chamfer-size) 0%,
    calc(100% - var(--chamfer-size)) 0%,
    /* Top-right chamfer */ 100% var(--chamfer-size),
    /* Right-middle point (if it were a hexagon, this would be 100% 50%) */ 100%
      calc(100% - var(--chamfer-size)),
    /* Bottom-right chamfer */ calc(100% - var(--chamfer-size)) 100%,
    var(--chamfer-size) 100%,
    /* Bottom-left chamfer */ 0% calc(100% - var(--chamfer-size)),
    /* Left-middle point */ 0% var(--chamfer-size)
  );
}

/* The inner container that holds the content.
  It has the main background and the same clip-path.
*/
.clipped-input-container {
  --chamfer-size: 15px; /* Must match the border chamfer-size */

  display: flex;
  align-items: center;
  gap: 8px; /* Space between items */
  padding: 0 15px;
  width: 312px;
  height: 50px;
  background: linear-gradient(90deg, #18165a 0%, #155173 100%);
  box-sizing: border-box;

  /* 8-point polygon for the octagonal shape, same as the border */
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

/* The "P" coin icon */
.icon {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 20px;
  height: 20px;
  background-color: #facc15; /* Gold color */
  border-radius: 50%;
  color: #a16207; /* Darker gold for the letter */
  font-weight: 700;
  font-size: 17px;
}

/* The "ool:" text label */
label {
  color: #3bd3ed;
  font-size: 16px;
  font-weight: 500;
  margin-right: -2px; /* Nudge it closer to the icon */
}

/* The actual input field */
input[type="text"] {
  flex-grow: 1; /* Takes up the remaining space */
  width: 100%; /* Important for flex-grow to work as expected */
  background: none;
  border: none;
  outline: none;
  color: #ffffff;
  font-size: 16px;
  padding: 0 24px;
}

input[type="text"]::placeholder {
  color: #6a7da9;
  opacity: 0.8;
}
</style>
