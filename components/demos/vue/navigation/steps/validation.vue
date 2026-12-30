<script setup lang="ts">
import { ref } from "vue";
import { Input, Steps } from "@harjs/vue-ui";

const STEPS = [
  { key: "name", title: "Name" },
  { key: "email", title: "Email" },
  { key: "done", title: "Done" },
];

const RULES = [
  { key: "name" as const, step: 1, shape: [{ type: "required" as const, message: "Name is required." }] },
  {
    key: "email" as const,
    step: 2,
    shape: [
      { type: "required" as const, message: "Email is required." },
      { type: "email" as const, message: "Enter a valid email." },
    ],
  },
];

const step = ref(0);
const form = ref({ name: "", email: "" });
</script>

<template>
  <Steps
    v-model="step"
    name="docs-steps-validation"
    :steps="STEPS"
    :validation="{ data: form, rules: RULES }"
    :config="{ locale: 'en' }"
  >
    <template #content="{ step: item, errors }">
      <Input
        v-if="item.key === 'name'"
        key="name"
        v-model="form.name"
        placeholder="Full name"
        :validation="{ text: errors.name }"
      />
      <Input
        v-else-if="item.key === 'email'"
        key="email"
        v-model="form.email"
        placeholder="Work email"
        :validation="{ text: errors.email }"
      />
      <p v-else>Account details are valid.</p>
    </template>
  </Steps>
</template>
