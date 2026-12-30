<script setup lang="ts">
import { h } from "vue";
import { Badge, GridSystem, Icon } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <Badge text="Ready" status="success" :icon="{ element: h(Icon, { icon: 'CheckCircle', size: 12 }) }" />
    <Badge text="Hold" status="warning" :icon="{ element: h(Icon, { icon: 'Warning', size: 12 }), position: 'end' }" />
    <Badge status="danger" aria-label="Failed" :icon="{ element: h(Icon, { icon: 'XCircle', size: 12 }) }" />
  </Flex>
</template>
