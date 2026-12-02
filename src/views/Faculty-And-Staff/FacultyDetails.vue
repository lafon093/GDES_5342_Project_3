<script setup>
import {ref, watch} from "vue";
import {useRoute} from "vue-router";
import NewFacultyData from "@/Data/NewFacultyData.js";

const route = useRoute()
const data = ref(null)
const facultyMember = NewFacultyData.find(person => person.id == route.params.facultyId)

const loadFaculty = async (id) => {
  data.value = NewFacultyData.find(faculty => faculty.id === Number(id)) ?? null
}

console.log(data.value)

watch(
    () => route.params.facultyId,
    (id) => loadFaculty(id),
    { immediate: true },
)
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