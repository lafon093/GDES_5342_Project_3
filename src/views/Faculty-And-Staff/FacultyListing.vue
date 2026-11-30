<script setup>
import PersonTypeList from "@/views/Faculty-And-Staff/PersonTypeList.vue";
</script>

<template>
<section class="faculty-listing">

  <h5>Faculty Listing</h5>

    <person-type-list type="faculty"/>

</section>
</template>

<style scoped>
h5{
  color: red;
  margin: 0;
}
</style>