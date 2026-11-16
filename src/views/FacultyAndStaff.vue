<script setup>

import InnerLayout from "@/views/InnerLayouts/InnerLayout.vue";
import TwoColumnLayout from "@/views/InnerLayouts/TwoColumnLayout.vue";
import FacultyHeads from "@/components/FacultyHeads.vue";
</script>

<template>
  <inner-layout>
    Faculty & Staff

    <two-column-layout>

      <template #left-top>
        Faculty and Staff content for the top of the left column
      </template>

      <template #left-bottom>
        <faculty-heads/>
      </template>

      <template #right-side>
        Content for Basso
      </template>

    </two-column-layout>

  </inner-layout>
</template>

<style scoped>

</style>