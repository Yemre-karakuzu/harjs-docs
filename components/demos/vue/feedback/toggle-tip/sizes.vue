<script setup lang="ts">
import { Button, GridSystem, ToggleTip } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const SIZES = ["xs", "sm", "md", "lg"] as const;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <ToggleTip
      v-for="size in SIZES"
      :key="size"
      :size="size"
      :content="`This is the ${size} size.`"
      :config="{ locale: 'en' }"
    >
      <Button :size="size" variant="outlined" color="gray">{{ size }}</Button>
    </ToggleTip>
  </Flex>
</template>
