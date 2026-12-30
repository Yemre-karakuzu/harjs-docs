<script setup lang="ts">
import { ref } from "vue";
import { Chip, Table } from "@harjs/vue-ui";
import type { TableColumnProps } from "@harjs/vue-ui/types";

type Status = "Active" | "Away" | "On leave";

type Person = {
  id: string;
  name: string;
  role: string;
  status: Status;
};

const people: Person[] = [
  { id: "1", name: "Ada Lovelace", role: "Engineer", status: "Active" },
  { id: "2", name: "Alan Turing", role: "Research", status: "Active" },
  { id: "3", name: "Grace Hopper", role: "Lead", status: "Away" },
  { id: "4", name: "Katherine Johnson", role: "Analyst", status: "Active" },
  { id: "5", name: "Margaret Hamilton", role: "Engineer", status: "On leave" },
];

const statusColor: Record<Status, "green" | "orange" | "gray"> = {
  Active: "green",
  Away: "orange",
  "On leave": "gray",
};

const columns: TableColumnProps<Person>[] = [
  { title: "Name", key: "name" },
  { title: "Role", key: "role" },
  {
    title: "Status",
    key: "status",
  },
];

const selected = ref<Person>();
</script>

<template>
  <Table
    title="Team"
    :track-by="(item) => item.id"
    :data="people"
    :columns="columns"
    :description="selected ? `Opened ${selected.name}.` : 'Click a row, or focus it and press Enter.'"
    @row-click="(item) => (selected = item)"
    :row-background-color="
      (item) => (item.id === selected?.id ? 'color-mix(in srgb, var(--blue-500) 12%, transparent)' : 'transparent')
    "
    :config="{ locale: 'en', columnManagement: { enabled: false } }"
  >
    <template #cell-status="{ item }">
      <Chip :text="item.status" :color="statusColor[item.status]" variant="surface" size="sm" />
    </template>
  </Table>
</template>
