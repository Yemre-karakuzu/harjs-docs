<script setup lang="ts">
import { computed, ref } from "vue";
import { Input } from "@harjs/vue-ui";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const emails = ref<string[]>(["ayse@example.com"]);
const rejected = ref<string>();
const validation = computed(() => (rejected.value ? { text: `"${rejected.value}" is not a valid email.` } : undefined));
</script>

<template>
  <Input.Tags
    v-model="emails"
    label="Recipients"
    placeholder="Add an email"
    :validate="(value) => EMAIL.test(value)"
    :validation="validation"
    @update:model-value="rejected = undefined"
    @reject="({ value }) => (rejected = value)"
  />
</template>
