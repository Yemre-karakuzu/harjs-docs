<script setup lang="ts">
import { Breadcrumb, GridSystem, Icon } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)">
    <Breadcrumb
      separator=">"
      :items="[{ label: 'Home', href: '#home' }, { label: 'Products', href: '#products' }, { label: 'Phones' }]"
    />
    <Breadcrumb
      :items="[{ label: 'Home', href: '#home' }, { label: 'Products', href: '#products' }, { label: 'Phones' }]"
    >
      <template #separator><Icon icon="CaretRight" :size="12" /></template>
    </Breadcrumb>
  </Flex>
</template>
