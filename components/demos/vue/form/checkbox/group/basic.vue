<script setup lang="ts">
import { reactive } from "vue";
import { Checkbox } from "@harjs/vue-ui";

const values = reactive({ design: true, docs: false, a11y: false });
</script>

<template>
  <Checkbox.Group title="Features">
    <Checkbox v-model="values.design" label="Design system" />
    <Checkbox v-model="values.docs" label="Documentation" />
    <Checkbox v-model="values.a11y" label="Accessibility" />
  </Checkbox.Group>
</template>
