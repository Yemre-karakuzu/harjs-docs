<script setup lang="ts">
import { ref } from "vue";
import { Button, GridSystem, Tabs, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const active = ref(0);

const TABS = [{ title: "Overview" }, { title: "Activity" }];
</script>

<template>
  <Tabs v-model="active" name="docs-tabs-slot" :tabs="TABS">
    <template #default="{ tab, index }">
      <Flex align-items="center" gap="var(--space-12)">
        <Paragraph>{{ tab.title }} panel</Paragraph>
        <Button v-if="index === 0" size="sm" variant="outlined" color="gray" @click="active = 1">Go to Activity</Button>
      </Flex>
    </template>
  </Tabs>
</template>
