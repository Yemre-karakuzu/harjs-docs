<script setup lang="ts">
import { ref } from "vue";
import { Table } from "@harjs/vue-ui";
import type { TableColumnProps } from "@harjs/vue-ui/types";

type Person = {
  id: string;
  name: string;
  role: string;
  hours: number;
  billable: boolean;
};

const people = ref<Person[]>([
  { id: "1", name: "Ada Lovelace", role: "Engineer", hours: 36, billable: true },
  { id: "2", name: "Alan Turing", role: "Research", hours: 32, billable: true },
  { id: "3", name: "Grace Hopper", role: "Lead", hours: 20, billable: false },
  { id: "4", name: "Katherine Johnson", role: "Analyst", hours: 40, billable: true },
]);

const roles = [
  { value: "Engineer", text: "Engineer" },
  { value: "Lead", text: "Lead" },
  { value: "Analyst", text: "Analyst" },
  { value: "Research", text: "Research" },
];

const columns: TableColumnProps<Person>[] = [
  {
    title: "Name",
    key: "name",
    editable: () => ({ type: "string" }),
  },
  {
    title: "Role",
    key: "role",
    editable: () => ({ type: "single-select", options: roles }),
  },
  {
    title: "Hours",
    key: "hours",
    config: { alignContent: "right", width: 96 },
    editable: () => ({ type: "number" }),
  },
  {
    title: "Billable",
    key: "billable",
    editable: () => ({ type: "boolean" }),
  },
];

const handleEdit = (item: Person) => {
  people.value = people.value.map((row) => (row.id === item.id ? item : row));
};
</script>

<template>
  <Table
    title="Timesheet"
    description="Edit a cell and `onEditable` writes the row back into state."
    :track-by="(item) => item.id"
    :data="people"
    :columns="columns"
    @editable="handleEdit"
    :config="{ locale: 'en', columnManagement: { enabled: false } }"
  />
</template>
