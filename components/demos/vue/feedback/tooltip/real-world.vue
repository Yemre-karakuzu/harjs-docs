<script setup lang="ts">
import { h } from "vue";
import { Button, GridSystem, Icon, Input, Tooltip, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const icon = { element: h(Icon, { icon: "Info" }) };
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-8)" width="22rem">
    <Flex align-items="center" gap="var(--space-8)">
      <Paragraph size="sm">Retention window</Paragraph>
      <Tooltip text="How long completed jobs stay in the archive before they are removed.">
        <Button
          variant="borderless"
          color="gray"
          shape="square"
          size="sm"
          aria-label="What this field is for"
          :icon="icon"
        />
      </Tooltip>
    </Flex>
    <Input placeholder="30 days" />
  </Flex>
</template>
