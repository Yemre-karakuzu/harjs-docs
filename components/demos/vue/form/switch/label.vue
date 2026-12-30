<script setup lang="ts">
import { ref } from "vue";
import { Switch } from "@harjs/vue-ui";

const checked = ref(true);
</script>

<template>
  <Switch v-model="checked" label="Email notifications" />
</template>
