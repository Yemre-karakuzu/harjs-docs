<script setup lang="ts">
import { h, ref } from "vue";
import { Button, Chip, GridSystem, Icon, Table, Typography } from "@harjs/vue-ui";
import type { TableColumnProps } from "@harjs/vue-ui/types";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

type Status = "Active" | "Away";

type Person = {
  id: string;
  name: string;
  role: string;
  status: Status;
};

const people = ref<Person[]>([
  { id: "1", name: "Ada Lovelace", role: "Engineer", status: "Active" },
  { id: "2", name: "Alan Turing", role: "Research", status: "Active" },
  { id: "3", name: "Grace Hopper", role: "Lead", status: "Away" },
]);

const statusColor: Record<Status, "green" | "orange"> = {
  Active: "green",
  Away: "orange",
};

const columns: TableColumnProps<Person>[] = [
  { title: "Name", key: "name" },
  { title: "Role", key: "role" },
  {
    title: "Status",
    key: "status",
  },
];

const selected = ref<Person[]>([]);
const note = ref("Use Invite on the left, or Create / Delete on the right.");

const handleInvite = () => {
  const count = selected.value.length || people.value.length;
  note.value = `Invite queued for ${count} teammate${count === 1 ? "" : "s"}.`;
};

const actions = {
  create: {
    onClick: () => {
      const id = String(people.value.length + 1);
      people.value.push({ id, name: `New teammate ${id}`, role: "Engineer", status: "Active" });
      note.value = "Created a teammate.";
    },
  },
  export: {
    title: "Export team",
    message: "Download the visible rows. In an app this would write CSV or PDF.",
    onClick: () => {
      note.value = `Export queued for ${people.value.length} rows.`;
    },
  },
  delete: {
    title: "Delete selected",
    message: "This removes the checked rows from local state.",
    onClick: () => {
      const ids = new Set(selected.value.map((item) => item.id));
      if (ids.size === 0) {
        note.value = "Select at least one row to delete.";
        return;
      }

      people.value = people.value.filter((item) => !ids.has(item.id));
      selected.value = [];
      note.value = `Removed ${ids.size} row${ids.size === 1 ? "" : "s"}.`;
    },
  },
};
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)" width="100%">
    <Table
      title="Team"
      description="Custom extra buttons sit on the left. Pass text on an action to label it; the tooltip comes from locale."
      :track-by="(item) => item.id"
      :data="people"
      :columns="columns"
      v-model:selections="selected"
      :actions="actions"
      :config="{ locale: 'en', columnManagement: { enabled: false } }"
    >
      <template #cell-status="{ item }">
        <Chip :text="item.status" :color="statusColor[item.status]" variant="surface" size="sm" />
      </template>
      <template #extra>
        <Button
          variant="outlined"
          size="sm"
          :icon="{ element: h(Icon, { icon: 'Inbox-Fill', size: 16 }) }"
          @click="handleInvite"
        >
          Invite
        </Button>
      </template>
    </Table>
    <Paragraph size="sm" color="gray-500">{{ note }}</Paragraph>
  </Flex>
</template>
