<script setup lang="ts">
import { ref } from "vue";
import { Radio } from "@harjs/vue-ui";

const plan = ref("starter");
</script>

<template>
  <Radio.Group v-model="plan" title="Plan">
    <Radio label="Starter" value="starter" />
    <Radio label="Pro" value="pro" />
    <Radio label="Enterprise" value="enterprise" />
  </Radio.Group>
</template>
