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
  dueDate: string;
  assigneeName: string;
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

const tasks: Record<string, Task[]> = {
  todo: [
    {
      id: "1",
      title: "Collect requirements",
      hint: "Intake, scope, and success metrics",
      tag: "Research",
      tagColor: "blue",
      due: "Apr 16",
      dueDate: "2026-04-16",
      assigneeName: ada.name,
      assignee: ada,
    },
    {
      id: "2",
      title: "Draft the API",
      hint: "Contracts, types, and error map",
      tag: "Backend",
      tagColor: "gray",
      due: "Apr 18",
      dueDate: "2026-04-18",
      assigneeName: alan.name,
      assignee: alan,
    },
  ],
  doing: [
    {
      id: "3",
      title: "Build the upload UI",
      hint: "Dropzone, progress, and file list",
      tag: "Design",
      tagColor: "orange",
      due: "Apr 14",
      dueDate: "2026-04-14",
      assigneeName: grace.name,
      assignee: grace,
    },
    {
      id: "5",
      title: "Wire filter query",
      hint: "Select, date, and keyword params",
      tag: "Backend",
      tagColor: "gray",
      due: "Apr 19",
      dueDate: "2026-04-19",
      assigneeName: ada.name,
      assignee: ada,
    },
  ],
  review: [
    {
      id: "7",
      title: "Review the motion spec",
      hint: "Drag preview and drop indicator",
      tag: "Design",
      tagColor: "purple",
      due: "Apr 17",
      dueDate: "2026-04-17",
      assigneeName: grace.name,
      assignee: grace,
    },
  ],
  done: [
    {
      id: "4",
      title: "Write the docs outline",
      hint: "Pages, examples, and props table",
      tag: "Docs",
      tagColor: "green",
      due: "Apr 12",
      dueDate: "2026-04-12",
      assigneeName: alan.name,
      assignee: alan,
    },
    {
      id: "6",
      title: "Audit the color tokens",
      hint: "Surface, border, and accent contrast",
      tag: "Design",
      tagColor: "teal",
      due: "Apr 11",
      dueDate: "2026-04-11",
      assigneeName: grace.name,
      assignee: grace,
    },
  ],
};

const board: KanbanBoardColumnProps<Task, { status: string }>[] = [
  {
    key: "todo",
    title: "To do",
    description: "Ready to pick up",
    titleColor: "#3b82f6",
    items: tasks.todo,
    columnProperties: { status: "todo" },
  },
  {
    key: "doing",
    title: "In progress",
    description: "Actively moving",
    titleColor: "#f59e0b",
    items: tasks.doing,
    columnProperties: { status: "doing" },
  },
  {
    key: "review",
    title: "Review",
    description: "Waiting on feedback",
    titleColor: "#a855f7",
    items: tasks.review,
    columnProperties: { status: "review" },
  },
  {
    key: "done",
    title: "Done",
    description: "Shipped this week",
    titleColor: "#22c55e",
    items: tasks.done,
    columnProperties: { status: "done" },
  },
];

const columns = ref(board);

const matchesQuery = (item: Task, query: KanbanBoardQuery | null) => {
  if (!query) return true;

  const { keyword, tag, assigneeName, dueDate } = query as {
    keyword?: string;
    tag?: string[];
    assigneeName?: string[];
    dueDate?: { from?: Date | string | null; to?: Date | string | null };
  };

  const text = `${item.title} ${item.hint} ${item.tag} ${item.assigneeName}`.toLowerCase();
  if (keyword && !text.includes(keyword.trim().toLowerCase())) return false;
  if (tag?.length && !tag.includes(item.tag)) return false;
  if (assigneeName?.length && !assigneeName.includes(item.assigneeName)) return false;

  const time = new Date(`${item.dueDate}T00:00:00`).getTime();
  if (dueDate?.from && time < new Date(dueDate.from).getTime()) return false;
  return !dueDate?.to || time <= new Date(dueDate.to).getTime();
};

const handleLazyLoad = (query: KanbanBoardQuery | null) => {
  columns.value = board.map((column) => ({
    ...column,
    items: column.items.filter((item) => matchesQuery(item, query)),
  }));
};
</script>

<template>
  <Flex flex-direction="column" width="100%" height="38rem">
    <KanbanBoard
      :track-by="(item) => item.id"
      :columns="columns"
      :config="{
        locale: 'en',
        filter: {
          keys: (item) => [
            { key: 'tag', name: 'Tag', value: item.tag, type: 'select' },
            { key: 'assigneeName', name: 'Assignee', value: item.assigneeName, type: 'select' },
            { key: 'dueDate', name: 'Due date', value: item.dueDate, type: 'date' },
          ],
        },
      }"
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
