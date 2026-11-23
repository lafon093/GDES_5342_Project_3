<script setup>
import FacultyAndStaff from "@/Data/FacultyAndStaff.js";
import FacultyContactCard from "@/views/Faculty-And-Staff/FacultyContactCard.vue";
</script>

<template>
  <section class="main">

    <faculty-contact-card v-for="somebody in FacultyAndStaff
    .filter(item => item.type === 'faculty')" :data ="somebody"/>




  </section>
</template>

<style scoped>

</style>