<script setup>
import {useRouter} from 'vue-router'

const myRouter = useRouter()
</script>

<template>
  <nav class="left-nav">
    <router-link :to="{name: 'about'}">
      About Us
    </router-link>

    <a href="faculty-staff-listing.html">Faculty &amp; Staff</a>
    <a href="#">Undergraduate Students</a>
    <a href="#">Graduate Students</a>
    <a href="courses-syllabi.html">Courses &amp; Syllabi</a>
    <a href="#">News &amp; Announcement</a>
    <a href="friends-alumni.html">Friends &amp; Alumni</a>

    <router-link :to="{name:'contact-us'}">
    Contact Us
    </router-link>





    <router-link v-for="(route, index) in myRouter.options.routes"
                 v-text="route.meta.prettyName"
                 :to="{name: route.name}"
    />


  </nav>
</template>

<style scoped>
nav {
  padding: 0 20px;
  a {
    display: block;
    color: #303137;
    font-size: 10px;
    padding: 10px 0 10px 15px;
    text-transform: uppercase;
    text-decoration: none;
    border-bottom: 2px solid var(--EDGreen);

    &:hover {
      background-color: var(--EDGreen);
      color: white;
    }
  }
}
</style>