<script setup lang="ts">
import { ref } from "vue";
import { GridSystem, Input } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const amount = ref("");
const price = ref("");
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Input.FormattedDecimal v-model="amount" locale="tr-TR" placeholder="Amount" />
    <Input.FormattedDecimal v-model="price" locale="tr-TR" placeholder="Price" :digits="{ minimum: 2, maximum: 2 }" />
  </Flex>
</template>
