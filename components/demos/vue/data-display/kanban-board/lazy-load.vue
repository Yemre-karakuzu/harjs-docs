<script setup lang="ts">
import { ref } from "vue";
import { Card, Chip, Divider, GridSystem, KanbanBoard, Typography } from "@harjs/vue-ui";
import type { KanbanBoardColumnProps, KanbanBoardQuery } from "@harjs/vue-ui/types";

const { Flex } = GridSystem;
const { Paragraph, Title } = Typography;

type TagColor = "blue" | "orange" | "green" | "purple" | "teal" | "gray";

type Task = {
  id: string;
  title: string;
  hint: string;
  tag: string;
  tagColor: TagColor;
  due: string;
  assignee: { initials: string; name: string; bg: string; fg: string };
};

const ada = {
  initials: "AL",
  name: "Ada Lovelace",
  bg: "light-dark(var(--blue-100), var(--blue-900))",
  fg: "light-dark(var(--blue-700), var(--blue-300))",
};
const grace = {
  initials: "GH",
  name: "Grace Hopper",
  bg: "light-dark(var(--purple-100), var(--purple-900))",
  fg: "light-dark(var(--purple-700), var(--purple-300))",
};
const alan = {
  initials: "AT",
  name: "Alan Turing",
  bg: "light-dark(var(--teal-100), var(--teal-900))",
  fg: "light-dark(var(--teal-700), var(--teal-300))",
};

const work: [string, string, TagColor, string][] = [
  ["Collect requirements", "Intake, scope, and success metrics", "blue", "Research"],
  ["Draft the API", "Contracts, types, and error map", "gray", "Backend"],
  ["Build the upload UI", "Dropzone, progress, and file list", "orange", "Design"],
  ["Wire filter query", "Select, date, and keyword params", "gray", "Backend"],
  ["Write the docs outline", "Pages, examples, and props table", "green", "Docs"],
  ["Audit the color tokens", "Surface, border, and accent contrast", "teal", "Design"],
  ["Review the motion spec", "Drag preview and drop indicator", "purple", "Design"],
  ["Ship the empty state", "Placeholder copy and illustration", "green", "Docs"],
  ["Map the error codes", "Client, timeout, and retry paths", "gray", "Backend"],
  ["Sketch the board shell", "Columns, nav, and safe area", "orange", "Design"],
  ["Tune the card density", "Title, hint, tag, and assignee", "teal", "Design"],
  ["Close the a11y gaps", "Live region and keyboard filters", "blue", "Research"],
];

const people = [ada, grace, alan];

function makeTasks(column: string): Task[] {
  return work.map(([title, hint, tagColor, tag], index) => ({
    id: `${column}-${index + 1}`,
    title,
    hint,
    tag,
    tagColor,
    due: `Apr ${10 + (index % 18)}`,
    assignee: people[index % people.length],
  }));
}

const catalog: Record<string, Task[]> = {
  todo: makeTasks("todo"),
  doing: makeTasks("doing"),
  review: makeTasks("review"),
  done: makeTasks("done"),
};

const columns = ref<KanbanBoardColumnProps<Task, { status: string }>[]>([
  {
    key: "todo",
    title: "To do",
    description: "Ready to pick up",
    titleColor: "#3b82f6",
    items: [],
    columnProperties: { status: "todo" },
  },
  {
    key: "doing",
    title: "In progress",
    description: "Actively moving",
    titleColor: "#f59e0b",
    items: [],
    columnProperties: { status: "doing" },
  },
  {
    key: "review",
    title: "Review",
    description: "Waiting on feedback",
    titleColor: "#a855f7",
    items: [],
    columnProperties: { status: "review" },
  },
  {
    key: "done",
    title: "Done",
    description: "Shipped this week",
    titleColor: "#22c55e",
    items: [],
    columnProperties: { status: "done" },
  },
]);
const loading = ref(true);
let request = 0;

const handleLazyLoad = (_query: KanbanBoardQuery | null, perPage: number, currentPage: number) => {
  const start = (currentPage - 1) * perPage;
  if (!Object.values(catalog).some((items) => start < items.length)) return;

  const id = ++request;
  loading.value = true;

  setTimeout(() => {
    if (id !== request) return;

    columns.value = columns.value.map((column) => {
      const page = catalog[column.key].slice(start, start + perPage);
      return { ...column, items: currentPage === 1 ? page : [...column.items, ...page] };
    });
    loading.value = false;
  }, 450);
};
</script>

<template>
  <Flex flex-direction="column" width="100%" height="28rem">
    <KanbanBoard
      :track-by="(item) => item.id"
      :columns="columns"
      :loading="loading"
      :config="{ locale: 'en', perPage: 4 }"
      @lazy-load="handleLazyLoad"
    >
      <template #item="{ item }">
        <Card :border="{ radius: '8' }">
          <Flex flex-direction="column" gap="var(--space-12)">
            <Flex flex-direction="column" gap="var(--space-4)">
              <Title
                size="md"
                font-weight="600"
                style="margin: 0; font-size: 0.875rem; letter-spacing: -0.02em; line-height: 1.35"
              >
                {{ item.title }}
              </Title>
              <Paragraph size="xs" color="gray-500">{{ item.hint }}</Paragraph>
            </Flex>
            <Divider :config="{ margin: '0' }" />
            <Flex align-items="center" justify-content="space-between" gap="var(--space-8)">
              <Chip :text="item.tag" :color="item.tagColor" variant="surface" size="sm" />
              <Flex align-items="center" gap="var(--space-8)">
                <Paragraph size="xs" color="gray-500">{{ item.due }}</Paragraph>
                <span
                  :title="item.assignee.name"
                  style="
                    display: inline-flex;
                    flex-shrink: 0;
                    align-items: center;
                    justify-content: center;
                    width: 1.5rem;
                    height: 1.5rem;
                    border-radius: 999px;
                    font-size: 0.625rem;
                    font-weight: 700;
                    letter-spacing: 0.02em;
                  "
                  :style="{ background: item.assignee.bg, color: item.assignee.fg }"
                >
                  {{ item.assignee.initials }}
                </span>
              </Flex>
            </Flex>
          </Flex>
        </Card>
      </template>
    </KanbanBoard>
  </Flex>
</template>
