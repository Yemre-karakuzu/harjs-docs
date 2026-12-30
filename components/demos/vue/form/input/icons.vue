<script setup lang="ts">
import { GridSystem, Icon, Input } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Input placeholder="Search">
      <Input.Icon position="start"><Icon icon="MagnifyingGlass" :size="16" /></Input.Icon>
    </Input>
    <Input placeholder="Email">
      <Input.Icon position="start"><Icon icon="Envelope" :size="16" /></Input.Icon>
    </Input>
  </Flex>
</template>
