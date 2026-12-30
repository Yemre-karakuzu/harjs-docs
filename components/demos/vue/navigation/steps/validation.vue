<script setup lang="ts">
import { ref } from "vue";
import { Radio, Steps, Typography } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const STEPS = [
  { key: "plan", title: "Plan" },
  { key: "region", title: "Region" },
  { key: "done", title: "Done" },
];

const RULES = [
  { key: "plan" as const, step: 1, shape: [{ type: "required" as const, message: "Choose a plan." }] },
  { key: "region" as const, step: 2, shape: [{ type: "required" as const, message: "Choose a region." }] },
];

const step = ref(0);
const form = ref({ plan: "", region: "" });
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
      <Radio.Group v-if="item.key === 'plan'" v-model="form.plan" title="Plan" :validation="{ text: errors.plan }">
        <Radio label="Starter" value="starter" />
        <Radio label="Pro" value="pro" />
      </Radio.Group>
      <Radio.Group
        v-else-if="item.key === 'region'"
        v-model="form.region"
        title="Region"
        :validation="{ text: errors.region }"
      >
        <Radio label="Europe" value="eu" />
        <Radio label="United States" value="us" />
      </Radio.Group>
      <Paragraph v-else>Workspace details are valid.</Paragraph>
    </template>
  </Steps>
</template>
