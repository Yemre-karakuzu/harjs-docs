<script setup lang="ts">
import { Timeline } from "@harjs/vue-ui";

const EVENTS = [
  { id: 1, from: "customer", title: "Customer wrote", text: "The invoice total looks wrong." },
  { id: 2, from: "support", title: "Support replied", text: "We are checking it now." },
  { id: 3, from: "support", title: "Support sent a file", text: "invoice-corrected.pdf" },
  { id: 4, from: "customer", title: "Customer closed the ticket", text: "Thanks, that is right." },
];
</script>

<template>
  <Timeline :config="{ side: 'alternate' }">
    <Timeline.Item
      v-for="event in EVENTS"
      :key="event.id"
      :title="event.title"
      :description="event.text"
      :color="event.from === 'customer' ? 'gray' : 'primary'"
      :config="{ side: event.from === 'customer' ? 'start' : 'end' }"
    />
  </Timeline>
</template>
