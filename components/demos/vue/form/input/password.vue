<script setup lang="ts">
import { ref } from "vue";
import { Icon, Input } from "@harjs/vue-ui";

const value = ref("");
</script>

<template>
  <Input v-model="value" label="Password" type="password">
    <Input.Icon position="start"><Icon icon="Lock" :size="16" /></Input.Icon>
  </Input>
</template>
