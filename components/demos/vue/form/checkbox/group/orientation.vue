<script setup lang="ts">
import { Checkbox } from "@harjs/vue-ui";
</script>

<template>
  <Checkbox.Group title="Horizontal" orientation="horizontal">
    <Checkbox label="One" default-value />
    <Checkbox label="Two" />
    <Checkbox label="Three" />
  </Checkbox.Group>
</template>
