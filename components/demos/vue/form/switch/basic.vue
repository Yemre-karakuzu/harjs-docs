<script setup lang="ts">
import { ref } from "vue";
import { Switch } from "@harjs/vue-ui";

const checked = ref(false);
</script>

<template>
  <Switch v-model="checked" label="Notifications" description="Get notified about new activity." />
</template>
