<script setup lang="ts">
import { Button, Card, Chip, GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const features = ["Unlimited projects", "SSO and audit log", "Priority support", "Workspace roles"];
</script>

<template>
  <Flex flex-wrap="wrap" gap="var(--space-16)" width="100%" align-items="stretch">
    <div style="flex: 1 1 16rem; min-width: 0">
      <Card title="Starter" color="gray-500">
        <Flex flex-direction="column" gap="var(--space-16)">
          <Flex align-items="baseline" gap="var(--space-8)">
            <span
              style="
                font-size: 1.75rem;
                font-weight: 700;
                letter-spacing: -0.04em;
                color: light-dark(var(--gray-800), var(--gray-200));
              "
            >
              $12
            </span>
            <Paragraph size="sm" color="gray-500">/ month</Paragraph>
          </Flex>
          <Paragraph>For small teams getting a design system off the ground.</Paragraph>
          <Flex flex-direction="column" gap="var(--space-8)">
            <Paragraph v-for="item in ['3 projects', 'Community support', 'Basic roles']" :key="item" size="sm">
              {{ item }}
            </Paragraph>
          </Flex>
          <Button variant="outlined" color="gray" full-width>Continue</Button>
        </Flex>
      </Card>
    </div>
    <div style="flex: 1 1 16rem; min-width: 0">
      <Card title="Studio" color="blue" variant="surface">
        <template #actions><Chip text="Popular" color="blue" variant="filled" size="sm" /></template>
        <Flex flex-direction="column" gap="var(--space-16)">
          <Flex align-items="baseline" gap="var(--space-8)">
            <span
              style="
                font-size: 1.75rem;
                font-weight: 700;
                letter-spacing: -0.04em;
                color: light-dark(var(--gray-800), var(--gray-200));
              "
            >
              $48
            </span>
            <Paragraph size="sm" color="gray-500">/ month</Paragraph>
          </Flex>
          <Paragraph>Everything in Starter, plus the controls a growing product team needs.</Paragraph>
          <Flex flex-direction="column" gap="var(--space-8)">
            <Paragraph v-for="item in features" :key="item" size="sm">{{ item }}</Paragraph>
          </Flex>
          <Button color="primary" full-width>Start trial</Button>
        </Flex>
      </Card>
    </div>
  </Flex>
</template>
