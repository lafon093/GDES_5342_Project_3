<script setup>

</script>

<template>
  <nav>
    <a href="#">Campus Directory</a>
    <a href="#">Department Calendar</a>
    <router-link :to=" {name: 'contact-us'}">
      Contact Us
    </router-link>
    <a href="#">
      <img src="../assets/HUMIS%20assests/u_small.gif" alt="U Logo">
    </a>
  </nav>
</template>

<style scoped>
@import "@/assets/TopAndBottomNavs.css";
</style>