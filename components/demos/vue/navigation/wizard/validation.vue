<script setup lang="ts">
import { ref } from "vue";
import { Input, Typography, Wizard } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const STEPS = [
  { key: "name", title: "Name", icon: "Folder" as const },
  { key: "email", title: "Email", icon: "Document" as const },
  { key: "done", title: "Review", icon: "CheckCircle" as const },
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
  <Wizard
    v-model="step"
    v-model:data="form"
    name="docs-wizard-validation"
    title="Create account"
    description="Each step must be valid before Next."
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
      <Paragraph v-else>Account details are valid. Complete finishes the flow.</Paragraph>
    </template>
  </Wizard>
</template>
