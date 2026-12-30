<script setup lang="ts">
import { ref } from "vue";
import { Radio } from "@harjs/vue-ui";

const checked = ref(false);
</script>

<template>
  <Radio v-model="checked" label="Email notifications" description="Send updates to your inbox." />
</template>
