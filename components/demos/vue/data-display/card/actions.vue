<script setup lang="ts">
import { Button, Card, Chip, GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;
</script>

<template>
  <Flex flex-wrap="wrap" gap="var(--space-16)" width="100%">
    <div style="flex: 1 1 20rem; min-width: 0">
      <Card title="Invoice INV-2041">
        <template #actions>
          <Button variant="borderless" color="gray" size="sm">Remind</Button>
          <Button color="primary" size="sm">Pay</Button>
        </template>
        <Flex flex-direction="column" gap="var(--space-12)">
          <Paragraph>Studio North · due 21 Aug 2026</Paragraph>
          <Flex align-items="center" justify-content="space-between" gap="var(--space-12)">
            <span
              style="
                font-size: 1.5rem;
                font-weight: 700;
                letter-spacing: -0.03em;
                color: light-dark(var(--gray-800), var(--gray-200));
              "
            >
              $2,480.00
            </span>
            <Chip text="Awaiting" color="orange" variant="surface" size="sm" />
          </Flex>
        </Flex>
      </Card>
    </div>
    <div style="flex: 1 1 20rem; min-width: 0">
      <Card title="Workspace access">
        <template #actions><Button color="primary" size="sm">Invite</Button></template>
        <Flex flex-direction="column" gap="var(--space-12)">
          <Paragraph>12 members can edit. 3 guests have read-only access to the design files.</Paragraph>
          <Flex flex-wrap="wrap" gap="var(--space-8)">
            <Chip text="Owners · 2" color="blue" variant="surface" size="sm" />
            <Chip text="Editors · 10" color="gray" variant="outlined" size="sm" />
          </Flex>
        </Flex>
      </Card>
    </div>
  </Flex>
</template>
