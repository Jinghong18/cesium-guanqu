<template>
  <div>
    <router-view />
    <DeepSeek></DeepSeek>
  </div>
</template>
<script setup>
import DeepSeek from "./components/deep-seek/index-page.vue";
</script>
<style>
* {
  margin: 0;
  padding: 0;
}
</style>
