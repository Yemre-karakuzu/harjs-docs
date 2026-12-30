<script setup lang="ts">
import { Radio } from "@harjs/vue-ui";
</script>

<template>
  <Radio.Group default-value="one" title="Horizontal" orientation="horizontal">
    <Radio label="One" value="one" />
    <Radio label="Two" value="two" />
    <Radio label="Three" value="three" />
  </Radio.Group>
</template>
