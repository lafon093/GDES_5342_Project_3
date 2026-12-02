<script setup>
import {useRoute} from "vue-router";

const route = useRoute()

import NewFacultyData from "@/Data/NewFacultyData.js";

const facultyMember = NewFacultyData.find(person => person.id == route.params.facultyId)
</script>

<template>
<section class="faculty-details">

  <div v-if="facultyMember" class="container">
    <h4 v-text="`${facultyMember.first_name} ${facultyMember.last_name}`"/>

    <img :src="facultyMember.photo"/>

    <p v-text="facultyMember.profile"/>
  </div>

  <p v-else>Sorry, no faculty member found at this id: {{route.params.facultyId}}</p>

</section>

</template>

<style scoped>
div.container {
  h4{
    color: red;
    margin: 0;
  }
  p{
    font-size: 12px;
  }
  img{
    float: left;
    margin: 0 10px 10px 0;
  }
}
</style>