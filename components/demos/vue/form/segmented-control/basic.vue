<script setup lang="ts">
import { ref } from "vue";
import { SegmentedControl } from "@harjs/vue-ui";

const OPTIONS = ["Day", "Week", "Month"].map((label) => ({ value: label.toLowerCase(), label }));

const period = ref("week");
</script>

<template>
  <SegmentedControl
    v-model="period"
    aria-label="Reporting period"
    :options="OPTIONS"
    style="width: 100%; max-width: 456px"
  />
</template>
