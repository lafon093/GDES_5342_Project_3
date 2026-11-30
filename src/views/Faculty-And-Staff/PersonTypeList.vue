<script setup>
import FacultyAndStaff from "@/Data/FacultyAndStaff.js";
import FacultyContactCard from "@/views/Faculty-And-Staff/FacultyContactCard.vue";
import {ref} from "vue";

const props = defineProps({
  type: {
    type: String,
    required: true,
  }
})

const name = ref('')
</script>

<template>

  <p>Value of the name variable:{{name}}</p>

  <label>
    Search by name:
    <input type="text" v-model="name"/>
  </label>

  <faculty-contact-card
      v-for="somebody in FacultyAndStaff
      .filter(item => item.type === props.type
        && (
            item.first_name.toLowerCase().includes(name) ||
            item.last_name.toLowerCase().includes(name)
        )
      )"
      :data ="somebody"/>
</template>

<style scoped>


</style>