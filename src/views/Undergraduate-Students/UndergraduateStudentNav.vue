<script setup>

</script>

<template>
  <section class="undergraduate-student-nav">

    <div class="undergrad-student-links">
      <router-link :to="{name: 'advising'}">
        Advising
      </router-link>

      <a href="#">Requirements</a>
      <a href="#">Scholarships</a>
      <a href="#">Graduation</a>
      <a href="#">Handbook</a>
      <a href="#">Student Advisory Committee</a>
      <a href="#">Phi Alpha Theta</a>
    </div>
  </section>

</template>

<style scoped>
section.undergraduate-student-nav{
  div.undergrad-student-links{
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
  }
}

</style>