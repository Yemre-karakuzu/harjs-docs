<script setup lang="ts">
import { h } from "vue";
import { Icon, Rating } from "@harjs/vue-ui";
</script>

<template>
  <Rating color="red" :default-value="3" :config="{ icon: h(Icon, { icon: 'Heart-Fill' }), locale: 'en' }" />
</template>
