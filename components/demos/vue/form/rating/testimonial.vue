<script setup lang="ts">
import { Avatar, Card, GridSystem, Rating, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;
</script>

<template>
  <div style="width: 100%; max-width: var(--size-360)">
    <Card>
      <Flex flex-direction="column" gap="var(--space-16)">
        <Rating read-only size="xs" color="orange" :model-value="5" :config="{ locale: 'en' }" />
        <Paragraph>Setup took ten minutes and the whole team was using it by the afternoon.</Paragraph>
        <Flex align-items="center" gap="var(--space-12)">
          <Avatar name="Elif Demir" />
          <Paragraph>Elif Demir, Product Manager</Paragraph>
        </Flex>
      </Flex>
    </Card>
  </div>
</template>
