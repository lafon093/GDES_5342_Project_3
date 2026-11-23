<script setup>
import FacultyAndStaff from "@/Data/FacultyAndStaff.js";
import FacultyContactCard from "@/views/Faculty-And-Staff/FacultyContactCard.vue";
</script>

<template>
  <section class="staff-listing">
  <h5>Staff Listing</h5>

    <faculty-contact-card v-for="somebody in FacultyAndStaff
    .filter(item => item.type === 'staff')" :data ="somebody"/>

  </section>
</template>/

<style scoped>
  h5{
    color: red;
    margin-top: 0;

  }
</style>