<script setup lang="ts">
import { Timeline } from "@harjs/vue-ui";
</script>

<template>
  <Timeline>
    <Timeline.Item opposite="Nov 1994" :indicator="1" title="Founded">Three people and a rented room.</Timeline.Item>
    <Timeline.Item opposite="September 2002" :indicator="2" title="First office abroad">
      The team grew to forty people.
    </Timeline.Item>
    <Timeline.Item opposite="Nov 2010" :indicator="3" title="Going public" />
  </Timeline>
</template>
