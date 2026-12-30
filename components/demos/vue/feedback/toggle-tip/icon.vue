<script setup lang="ts">
import { h } from "vue";
import { Icon, ToggleTip } from "@harjs/vue-ui";
</script>

<template>
  <ToggleTip
    content="Only workspace admins can change this setting."
    :config="{
      icon: h(Icon, { icon: 'Information-Circle-Fill' }),
      texts: { trigger: 'Who can change this?' },
      locale: 'en',
    }"
  />
</template>
