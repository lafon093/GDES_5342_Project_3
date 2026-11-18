<script setup>

import InnerLayout from "@/views/InnerLayouts/InnerLayout.vue";
import TwoColumnLayout from "@/views/InnerLayouts/TwoColumnLayout.vue";
import FacultyHeads from "@/views/Faculty-And-Staff/FacultyHeads.vue";
import FacultyListingNav from "@/views/Faculty-And-Staff/FacultyListingNav.vue";
</script>

<template>
  <inner-layout>

    <two-column-layout>

      <template #left-top>
        <faculty-listing-nav/>
      </template>

      <template #left-bottom>
        <faculty-heads/>
      </template>

      <template #right-side>
        Content for Basso
        <router-view/>
      </template>

    </two-column-layout>

  </inner-layout>
</template>

<style scoped>

</style>