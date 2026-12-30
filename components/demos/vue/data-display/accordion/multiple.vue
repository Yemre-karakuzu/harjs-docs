<script setup lang="ts">
import { Accordion } from "@harjs/vue-ui";

const ITEMS = [
  { key: "a", title: "Account", content: "Name, email and password." },
  {
    key: "b",
    title: "Notifications",
    content: "Choose which updates you receive.",
  },
  {
    key: "c",
    title: "Billing",
    content: "Only owners can change billing.",
    disabled: true,
  },
];
</script>

<template>
  <Accordion :items="ITEMS" multiple :default-value="['a', 'b']" style="width: 100%; max-width: 480px" />
</template>
