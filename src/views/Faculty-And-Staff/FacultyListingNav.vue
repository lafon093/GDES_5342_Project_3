<script setup>
import NewFacultyData from "@/Data/NewFacultyData.js";
import {useRoute} from "vue-router";
import {computed} from "vue";

const route = useRoute();
const isOnNewFacultyRoute = computed(() => {
  return route.name === 'new-faculty' || route.name ==='faculty-details';
})
</script>

<template>
  <section class="faculty-listing-nav">
    <h4> Faculty & Staff </h4>

    <div class = "links">
      <router-link :to="{name: 'new-faculty'}">
        New Faculty
      </router-link>

      <div v-if="isOnNewFacultyRoute" class="indented">

        <router-link
            v-for="person in NewFacultyData"
            :to="{name: 'faculty-details', params: {facultyId: person.id}}"
            v-text="`${person.first_name} ${person.last_name}`"
            />
      </div>

      <router-link :to="{ name: 'faculty-listing' }">
        Faculty Listing
      </router-link>

      <router-link :to="{ name: 'staff-listing' }">Staff Listing</router-link>
    </div>

  </section>


</template>

<style scoped>
section.faculty-listing-nav{
  h4{
    color: red;
    margin-top: 0;
    text-transform: uppercase;

  }
  div.links{
    display: flex;
    flex-direction: column;
    font-size: 0.75rem;
    gap: 4px;

    a{
      color: black;
      text-decoration: none;

      &:hover{
        text-decoration: underline;
      }

      &.router-link-exact-active{
        font-weight: bold;
      }
    }

    .indented{
      margin-left: 1rem;
      display: flex;
      flex-direction: column;

      a{
        color: red;
        padding: 2px;
      }
    }
  }
}
</style>