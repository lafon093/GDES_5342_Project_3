<script setup>
const props = defineProps({
  data: {
    type: Object,
    required: true,
  }
})
</script>

<template>

  <p class="faculty-contact-card">
    <span class="name">{{ props.data.first_name }} {{ props.data.last_name }} </span>
    <span class ="title">{{ props.data.title }}</span>
    <span class ="address">{{props.data.address}}</span>

    <span><a :href="'tel:' + props.data.phoneNumber" v-text="props.data.phoneNumber"/></span>

    <span><a :href="'mailto:' + props.data.email" v-text="props.data.email"/></span>
  </p>

</template>

<style scoped>
p.faculty-contact-card {
  font-size: 0.75rem;

  span{
    display:block;

    &.name{
      font-weight: bold;
    }
  }

  a{
    color:black;
    text-decoration: none;

    &:hover{
      text-decoration: underline;
    }
  }
}
</style>