<script setup></script>

<template>
  <div class="container">
    <div class="header">Home Page</div>
    <div class="desc">
      This content is now in Home.vue<br />
      REM adaptation should still work.
    </div>

    <div class="box">
      Width: 300px<br />
      Height: 100px
    </div>

    <div class="full-width">Width: 375px (Full Width)</div>
  </div>
</template>

<style scoped>
.container {
  width: 100%;
  font-family: sans-serif;
}
.header {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 15px;
  color: #333;
}
.desc {
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
  line-height: 1.5;
}
.box {
  width: 300px;
  height: 100px;
  background-color: #409eff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 16px;
}
.full-width {
  width: 375px;
  height: 50px;
  background-color: #67c23a;
  color: white;
  line-height: 50px;
  text-align: center;
  font-size: 16px;
}
</style>
