<script setup>

</script>

<template>
  <section class="faculty-listing-nav">
    <h4> Faculty & Staff </h4>

    <div class = "links">
      <a href="#">New Faculty</a>
      <a href="#">Faculty Listing</a>
      <a href="#">Staff Listing</a>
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


    }
  }
}
</style>