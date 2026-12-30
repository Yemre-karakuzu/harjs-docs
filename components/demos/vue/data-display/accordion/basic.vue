<script setup lang="ts">
import { Accordion } from "@harjs/vue-ui";

const ITEMS = [
  {
    key: "shipping",
    title: "Shipping",
    content: "Orders ship within two business days.",
  },
  {
    key: "returns",
    title: "Returns",
    content: "Return any item within 30 days of delivery.",
  },
  {
    key: "support",
    title: "Support",
    content: "Reach the team from the help center at any time.",
  },
];
</script>

<template>
  <Accordion :items="ITEMS" :default-value="['shipping']" style="width: 100%; max-width: 480px" />
</template>
