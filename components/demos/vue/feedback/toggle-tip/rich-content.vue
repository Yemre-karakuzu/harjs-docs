<script setup lang="ts">
import { Button, GridSystem, ToggleTip, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Title, Paragraph } = Typography;
</script>

<template>
  <ToggleTip aria-label="Storage limit" :config="{ arrow: true, locale: 'en' }">
    <template #content>
      <Flex flex-direction="column" align-items="flex-start" gap="var(--space-8)">
        <Title size="xs">Storage limit</Title>
        <Paragraph size="sm">Your plan includes 10 GB. Files in the trash count towards it.</Paragraph>
        <Button size="xs" variant="outlined" color="gray">Empty trash</Button>
      </Flex>
    </template>
    <Button variant="outlined" color="gray">8.4 GB used</Button>
  </ToggleTip>
</template>
