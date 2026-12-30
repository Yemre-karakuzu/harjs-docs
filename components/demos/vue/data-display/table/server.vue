<script setup lang="ts">
import { computed, ref } from "vue";
import { Chip, Table } from "@harjs/vue-ui";
import type { TableColumnProps, TableSort, TableSearchedParam } from "@harjs/vue-ui/types";

type Status = "Active" | "Away" | "On leave";

type Person = {
  id: string;
  name: string;
  role: string;
  team: string;
  status: Status;
};

type Filters = TableSearchedParam | null;

const catalog: Person[] = [
  { id: "1", name: "Ada Lovelace", role: "Engineer", team: "Platform", status: "Active" },
  { id: "2", name: "Alan Turing", role: "Research", team: "Crypto", status: "Active" },
  { id: "3", name: "Grace Hopper", role: "Lead", team: "Compiler", status: "Away" },
  { id: "4", name: "Katherine Johnson", role: "Analyst", team: "Flight", status: "Active" },
  { id: "5", name: "Margaret Hamilton", role: "Engineer", team: "Apollo", status: "On leave" },
  { id: "6", name: "Donald Knuth", role: "Research", team: "Typesetting", status: "Active" },
  { id: "7", name: "Barbara Liskov", role: "Lead", team: "Platform", status: "Active" },
  { id: "8", name: "Hedy Lamarr", role: "Engineer", team: "Crypto", status: "Away" },
  { id: "9", name: "Tim Berners-Lee", role: "Engineer", team: "Platform", status: "Active" },
  { id: "10", name: "Radia Perlman", role: "Analyst", team: "Compiler", status: "Active" },
  { id: "11", name: "Frances Allen", role: "Research", team: "Compiler", status: "On leave" },
  { id: "12", name: "Ken Thompson", role: "Engineer", team: "Platform", status: "Away" },
];

const statusColor: Record<Status, "green" | "orange" | "gray"> = {
  Active: "green",
  Away: "orange",
  "On leave": "gray",
};

const readFilter = (params: Filters, key: string) => {
  const entry = params?.[key];
  const first = Array.isArray(entry) ? entry[0] : entry;
  return String(first?.value ?? "")
    .trim()
    .toLowerCase();
};

const columns: TableColumnProps<Person>[] = [
  { title: "Name", key: "name", filterDataType: "string" },
  { title: "Role", key: "role", filterDataType: "string" },
  { title: "Team", key: "team", filterDataType: "string" },
  {
    title: "Status",
    key: "status",
  },
];

const page = ref(1);
const perPage = ref(10);
const filters = ref<Filters>(null);
const sorts = ref<TableSort<Person>[]>([]);

// Bir uygulamada bu işi sunucu yapar
const filtered = computed(() => {
  const items = catalog.filter((item) =>
    (["name", "role", "team"] as const).every((key) =>
      item[key].toLowerCase().includes(readFilter(filters.value, key)),
    ),
  );

  for (const { key, direction } of sorts.value) {
    if (!direction) continue;
    const order = direction === "asc" ? 1 : -1;
    items.sort((a, b) => order * String(a[key as keyof Person]).localeCompare(String(b[key as keyof Person])));
  }

  return items;
});

const pageItems = computed(() => filtered.value.slice((page.value - 1) * perPage.value, page.value * perPage.value));

const handleSearch = (params: Filters) => {
  filters.value = params;
  page.value = 1;
};

const handlePage = (nextPage: number, nextPerPage: number) => {
  page.value = nextPage;
  perPage.value = nextPerPage;
};
</script>

<template>
  <Table
    title="Directory"
    description="`isServerSide` leaves filtering, sorting, and paging to you. Table only emits the query."
    :track-by="(item) => item.id"
    :data="pageItems"
    :columns="columns"
    :pagination="{ totalRecords: filtered.length, perPage, currentPage: page, onChange: handlePage }"
    @searched-params="handleSearch"
    @sorted-params="(params) => (sorts = params)"
    :config="{
      locale: 'en',
      isServerSide: true,
      isSearchable: true,
      isProperties: true,
      columnManagement: { enabled: false },
    }"
  >
    <template #cell-status="{ item }">
      <Chip :text="item.status" :color="statusColor[item.status]" variant="surface" size="sm" />
    </template>
  </Table>
</template>
