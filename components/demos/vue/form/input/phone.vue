<script setup lang="ts">
import { ref } from "vue";
import { Input } from "@harjs/vue-ui";

const options = [
  { value: "+90", text: "TR +90" },
  { value: "+1", text: "US +1" },
  { value: "+44", text: "UK +44" },
  { value: "+49", text: "DE +49" },
];

const phone = ref("");
const country = ref<string | undefined>("+90");
</script>

<template>
  <Input.Phone v-model="phone" v-model:option="country" placeholder="Phone" :options="options" />
</template>
