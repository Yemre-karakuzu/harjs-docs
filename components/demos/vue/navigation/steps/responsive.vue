<script setup lang="ts">
import { ref } from "vue";
import { GridSystem, Icon, Steps, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Title, Paragraph } = Typography;

const STEPS = [
  { key: "account", title: "Account", icon: "Folder" as const },
  { key: "details", title: "Details", icon: "Document" as const },
  { key: "payment", title: "Payment", icon: "CreditCard" as const },
];

const HEADINGS: Record<string, { title: string; description: string }> = {
  account: { title: "Workspace", description: "Name the workspace and choose a region." },
  details: { title: "Company", description: "Add billing profile and contact email." },
  payment: { title: "Payment Method", description: "Select the payment method you would like" },
};

const step = ref(2);
</script>

<template>
  <Steps
    v-model="step"
    name="docs-steps-responsive"
    :steps="STEPS"
    :config="{
      locale: 'en',
      header: true,
      theme: { current: 'light-dark(var(--blue-800), var(--blue-200))', completed: 'var(--green-500)' },
    }"
  >
    <template #content="{ step: item }">
      <Flex flex-wrap="wrap" align-items="flex-start" gap="var(--space-24)" width="100%">
        <Flex flex-direction="column" gap="var(--space-8)" flex="1 1 12rem">
          <Title size="md">{{ HEADINGS[item.key].title }}</Title>
          <Paragraph color="gray-500">{{ HEADINGS[item.key].description }}</Paragraph>
        </Flex>
        <Flex flex-direction="column" gap="var(--space-12)" flex="2 1 18rem">
          <Paragraph v-if="item.key === 'account'">Account details stay in this column on wide panes.</Paragraph>
          <Paragraph v-else-if="item.key === 'details'">The form sits in the wider column on the right.</Paragraph>
          <template v-else>
            <Flex align-items="center" gap="var(--space-8)">
              <Icon icon="CreditCard" :size="18" fill="light-dark(var(--blue-800), var(--blue-200))" />
              <Paragraph>Card</Paragraph>
            </Flex>
            <Flex align-items="center" gap="var(--space-8)">
              <Icon icon="Inbox-Fill" :size="18" fill="var(--gray-500)" />
              <Paragraph color="gray-500">Bank transfer</Paragraph>
            </Flex>
          </template>
        </Flex>
      </Flex>
    </template>
  </Steps>
</template>
