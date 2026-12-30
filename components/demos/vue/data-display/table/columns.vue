<script setup lang="ts">
import { Chip, Table } from "@harjs/vue-ui";
import type { TableColumnProps } from "@harjs/vue-ui/types";

type Status = "Active" | "Away" | "On leave";

type Person = {
  id: string;
  name: string;
  role: string;
  team: string;
  status: Status;
  location: string;
};

const people: Person[] = [
  { id: "1", name: "Ada Lovelace", role: "Engineer", team: "Platform", status: "Active", location: "London" },
  { id: "2", name: "Alan Turing", role: "Research", team: "Crypto", status: "Active", location: "Manchester" },
  { id: "3", name: "Grace Hopper", role: "Lead", team: "Compiler", status: "Away", location: "New York" },
  { id: "4", name: "Katherine Johnson", role: "Analyst", team: "Flight", status: "Active", location: "West Virginia" },
];

const statusColor: Record<Status, "green" | "orange" | "gray"> = {
  Active: "green",
  Away: "orange",
  "On leave": "gray",
};

const columns: TableColumnProps<Person>[] = [
  { title: "Name", key: "name" },
  { title: "Role", key: "role" },
  { title: "Team", key: "team" },
  {
    title: "Status",
    key: "status",
  },
  { title: "Location", key: "location" },
];
</script>

<template>
  <Table
    title="Team"
    description="Manage Columns toggles visibility, order, and PDF export. Layout is stored per `storageKey`."
    :track-by="(item) => item.id"
    :data="people"
    :columns="columns"
    :config="{
      locale: 'en',
      columnManagement: { enabled: true, storageKey: 'docs-table-columns', pdfExport: false },
    }"
  >
    <template #cell-status="{ item }">
      <Chip :text="item.status" :color="statusColor[item.status]" variant="surface" size="sm" />
    </template>
  </Table>
</template>
