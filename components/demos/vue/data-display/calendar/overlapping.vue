<script setup lang="ts">
import { Calendar, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

type EventItem = {
  id: string;
  title: string;
  start: Date;
  end: Date;
};

const at = (startHour: number, startMinute: number, endHour: number, endMinute: number) => {
  const start = new Date();
  start.setHours(startHour, startMinute, 0, 0);
  const end = new Date();
  end.setHours(endHour, endMinute, 0, 0);
  return { start, end };
};

const events: EventItem[] = [
  { id: "1", title: "Standup", ...at(9, 0, 9, 30) },
  { id: "2", title: "Pairing", ...at(9, 15, 10, 45) },
  { id: "3", title: "Design critique", ...at(9, 30, 11, 0) },
  { id: "4", title: "Office hours", ...at(14, 0, 15, 0) },
  { id: "5", title: "Incident review", ...at(14, 30, 16, 0) },
];
</script>

<template>
  <Flex flex-direction="column" width="100%" height="36rem">
    <Calendar tracked-by="id" :data="events" default-view="Day" :config="{ locale: 'en' }">
      <template #item="{ item }">{{ item.title }}</template>
    </Calendar>
  </Flex>
</template>
