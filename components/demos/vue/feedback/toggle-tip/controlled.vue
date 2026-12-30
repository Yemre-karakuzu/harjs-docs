<script setup lang="ts">
import { ref } from "vue";
import { GridSystem, Switch, ToggleTip } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const open = ref(false);
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-16)">
    <!-- close.outside kapalı: Switch'e basmak paneli önce kapatıp sonra yeniden açmasın -->
    <ToggleTip
      v-model:open="open"
      content="Opened by the button or the switch."
      :config="{ close: { outside: false }, focus: { auto: false }, locale: 'en' }"
    />
    <Switch v-model="open" label="Open" />
  </Flex>
</template>
