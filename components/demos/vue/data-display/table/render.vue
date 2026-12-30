<script setup lang="ts">
import { Chip, GridSystem, Table } from "@harjs/vue-ui";
import type { TableColumnProps } from "@harjs/vue-ui/types";

const { Flex } = GridSystem;

type Status = "Active" | "Away" | "On leave";

type Person = {
  id: string;
  name: string;
  role: string;
  team: string;
  status: Status;
  hours: number;
};

const people: Person[] = [
  { id: "1", name: "Ada Lovelace", role: "Engineer", team: "Platform", status: "Active", hours: 36 },
  { id: "2", name: "Alan Turing", role: "Research", team: "Crypto", status: "Active", hours: 32 },
  { id: "3", name: "Grace Hopper", role: "Lead", team: "Compiler", status: "Away", hours: 20 },
  { id: "4", name: "Katherine Johnson", role: "Analyst", team: "Flight", status: "Active", hours: 40 },
];

const statusColor: Record<Status, "green" | "orange" | "gray"> = {
  Active: "green",
  Away: "orange",
  "On leave": "gray",
};

const BADGE =
  "display: inline-flex; flex-shrink: 0; align-items: center; justify-content: center; width: 1.75rem; height: 1.75rem; border-radius: 999px; background: light-dark(var(--blue-100), var(--blue-900)); color: light-dark(var(--blue-700), var(--blue-300)); font-size: 0.625rem; font-weight: 700; letter-spacing: 0.02em";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

const columns: TableColumnProps<Person>[] = [
  {
    title: "Name",
    key: "name",
  },
  { title: "Team", key: "team" },
  {
    title: "Status",
    key: "status",
  },
  {
    title: "Hours",
    key: "hours",
    config: { alignContent: "right", width: 88 },
  },
];
</script>

<template>
  <Table
    title="Capacity"
    description="The `cell-*` slots own the cells. Alignment and width live on `config`."
    :track-by="(item) => item.id"
    :data="people"
    :columns="columns"
    :config="{ locale: 'en', columnManagement: { enabled: false } }"
  >
    <template #cell-name="{ item }">
      <Flex align-items="center" gap="var(--space-8)">
        <span :style="BADGE">{{ initials(item.name) }}</span>
        <span>{{ item.name }}</span>
      </Flex>
    </template>
    <template #cell-status="{ item }">
      <Chip :text="item.status" :color="statusColor[item.status]" variant="surface" size="sm" />
    </template>
    <template #cell-hours="{ item }">
      <span style="font-variant-numeric: tabular-nums">{{ item.hours }}h</span>
    </template>
  </Table>
</template>
