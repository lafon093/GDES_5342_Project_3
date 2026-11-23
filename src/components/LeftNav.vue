<script setup>
import {useRouter} from 'vue-router'

const myRouter = useRouter()
</script>

<template>
  <nav class="left-nav">
    <router-link v-for="(route, index) in myRouter.options.routes
    .filter(route => route.meta?.hideMe !== true)"
                 :key="index"
                 v-text="route.meta?.prettyName"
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

    &.router-link-active{
      font-weight:bold;
      font-size:12px;
    }
  }
}
</style>