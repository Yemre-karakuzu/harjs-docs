<script setup lang="ts">
import { ref } from "vue";
import { GridSystem, Radio } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const vertical = ref("starter");
const horizontal = ref("starter");
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Radio.Group v-model="vertical" title="Vertical">
      <Radio.Card value="starter" title="Starter" description="For small teams getting started." />
      <Radio.Card value="pro" title="Pro" description="Unlimited projects and priority support." />
    </Radio.Group>
    <Radio.Group v-model="horizontal" title="Horizontal" orientation="horizontal">
      <Radio.Card value="starter" title="Starter" description="For small teams getting started." />
      <Radio.Card value="pro" title="Pro" description="Unlimited projects and priority support." />
    </Radio.Group>
  </Flex>
</template>
