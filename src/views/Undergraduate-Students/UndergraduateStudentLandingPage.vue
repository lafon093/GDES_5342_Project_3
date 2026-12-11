<script setup>
import InnerLayout from "@/views/InnerLayouts/InnerLayout.vue";
import TwoColumnLayout from "@/views/InnerLayouts/TwoColumnLayout.vue";
import UndergraduateStudentNav from "@/views/Undergraduate-Students/UndergraduateStudentNav.vue";

import {useRoute} from "vue-router";
import {computed} from "vue";

const route = useRoute();
const isOnUndergradStudentRoute = computed(() => {
  return route.name === 'undergraduate-students' || route.name ==='undergraduate-students';
})

</script>

<template>
  <inner-layout>
    <h1 v-if="$route.name === 'undergraduate-students'" >Undergraduate Students</h1>

    <two-column-layout>
      <template #left-top>

        <h3 v-if="$route.name === 'advising'">Undergraduate students</h3>

        <UndergraduateStudentNav/>
      </template>

      <template #left-bottom>
      </template>

      <template #right-side>
        <section v-if="isOnUndergradStudentRoute">
          <img src="@/assets/HUMIS%20assests/undergrad-students-classroom.png" alt="students sitting in a classroom">

          <p>History lies at the center of a liberal arts education. History
            courses convey our collective knowledge of the human past
            and emphasize written and oral skills, analysis and critical
            thinking, and the ability to assess conflicting interpretations.
            These skills prepare students for the responsibilities of
            citizenship and cultivate an awareness of the complexities
            of life. History provides valuable preparation for careers
            in university and college teaching and research, primary
            and secondary education, law, government, public service,
            journalism, libraries and museums, international business,
            and medicine.</p>

          <h6>
            <a href="#"> >> More reasons to study history</a>
          </h6>
        </section>

        <router-view/>
      </template>

    </two-column-layout>

  </inner-layout>

</template>

<style scoped>


h1,h3,h6{
  color: red;
  text-transform: uppercase;
}

h1{
  text-align: center;
  text-decoration: underline;
  text-decoration-thickness: 8px;
}

img{
  width: 100%;
  height: 200px;
  border-radius: 16px;
}

p{
  font-size: 12px;
}

a{
  text-decoration: none;
  color: red;

  &:hover{
    text-decoration: underline;
  }
}

</style>