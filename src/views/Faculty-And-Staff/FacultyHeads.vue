<script setup>
import FacultyContactCard from "@/views/Faculty-And-Staff/FacultyContactCard.vue";

const ericH = { /* JavaScript Object */
  first_name: "Eric",
  last_name: "Hinderaker",
  title: "Department Chair",
  address: "308 Carlson Hall",
  phoneNumber: "581-5685",
  email: 'ehinderaler@history.utah.edu',
}

const aBiesigner = {
  first_name: "Amanda",
  last_name: "Biesinger",
  title: "Undergraduate Advisor",
  address: "211 Carlson Hall",
  phoneNumber: "581-6420",
  email: 'amanda.biesigner@history.utah.edu'
}

const rHorn = {
  first_name: "Rebecca",
  last_name: "Horn",
  title: "Associate Chair",
  address: "211 Carlson Hall",
  phoneNumber: "581-5294",
  email: 'rebecca.horn@history.utah.edu'
}

const lAdams = {
  first_name: "Lindsey",
  last_name: "Adams",
  title: "Graduate Director",
  address: "211 Carlson Hall",
  phoneNumber: "581-8592",
  email: 'winthrop.adams@utah.edu'
}

const faculty = [ericH, aBiesigner,rHorn, lAdams]
</script>

<template>

<faculty-contact-card v-for="somebody in faculty" :data ="somebody"/>

</template>

<style scoped>

</style>