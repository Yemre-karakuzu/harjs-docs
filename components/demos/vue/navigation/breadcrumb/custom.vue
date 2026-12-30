<script setup lang="ts">
import { h } from "vue";
import { Breadcrumb, Chip } from "@harjs/vue-ui";

const items = [
  { label: "Home", href: "#home" },
  { label: ["Products", h(Chip, { text: "12", color: "blue", size: "xs" })], href: "#products" },
  { label: "Cameras" },
];
</script>

<template>
  <Breadcrumb :items="items" />
</template>
