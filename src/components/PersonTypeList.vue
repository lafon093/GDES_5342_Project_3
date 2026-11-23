<script setup>
import FacultyAndStaff from "@/Data/FacultyAndStaff.js";
import FacultyContactCard from "@/views/Faculty-And-Staff/FacultyContactCard.vue";

const props = defineProps({
  type: {
    type: String,
    required: true,
  }
})
</script>

<template>
<faculty-contact-card v-for="somebody in FacultyAndStaff
        .filter(item => item.type === 'props.type')" :data ="somebody"/>

</template>

<style scoped>

</style>