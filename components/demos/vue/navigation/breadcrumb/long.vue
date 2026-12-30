<script setup lang="ts">
import { Breadcrumb, GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)">
    <Breadcrumb
      :max-items="4"
      :items="[
        { label: 'Home', href: '#home' },
        { label: 'Products', href: '#products' },
        { label: 'Electronics', href: '#electronics' },
        { label: 'Mobile', href: '#mobile' },
        { label: 'Smartphones', href: '#smartphones' },
        { label: 'Apple', href: '#apple' },
        { label: 'iPhone 15 Pro' },
      ]"
    />
    <Paragraph size="sm" color="gray-600">
      The ellipsis opens a menu of hidden pages. Pick a crumb to jump without expanding the trail.
    </Paragraph>
  </Flex>
</template>
