<script setup lang="ts">
import { Avatar } from "@harjs/vue-ui";
</script>

<template>
  <Avatar.Group :max="3" size="md">
    <Avatar name="Caner Şanlı" />
    <Avatar name="Kaan Çetin" color="primary" />
    <Avatar name="Deniz Kaya" />
    <Avatar name="Elif Demir" />
    <Avatar name="Mert Arslan" />
  </Avatar.Group>
</template>
