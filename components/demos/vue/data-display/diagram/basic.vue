<script setup lang="ts">
import { ref } from "vue";
import { Diagram, GridSystem } from "@harjs/vue-ui";
import type { EdgeData, NodeData } from "@harjs/vue-ui/types";

const { Flex } = GridSystem;

type Node = NodeData & { color?: string };

const nodes = ref<Node[]>([
  { id: "kanban", position: { x: 48, y: 36 }, data: "Kanban & Tablo" },
  { id: "form", position: { x: 248, y: 36 }, data: "Form" },
  { id: "pdf", position: { x: 392, y: 36 }, data: "PDF" },
  { id: "lookup", position: { x: 520, y: 36 }, data: "Lookup" },
  { id: "apps", position: { x: 248, y: 156 }, data: "Uygulama / Modül / Sayfalar" },
  { id: "bridge", position: { x: 336, y: 268 }, data: null, color: "var(--green-500)" },
  { id: "client", position: { x: 292, y: 360 }, data: "FlowaERP CLIENT" },
  { id: "out-1", position: { x: 180, y: 500 }, data: null, color: "var(--orange-500)" },
  { id: "out-2", position: { x: 260, y: 520 }, data: null, color: "var(--orange-500)" },
  { id: "out-3", position: { x: 340, y: 528 }, data: null, color: "var(--orange-500)" },
  { id: "out-4", position: { x: 420, y: 520 }, data: null, color: "var(--orange-500)" },
  { id: "out-5", position: { x: 500, y: 500 }, data: null, color: "var(--orange-500)" },
]);

const edges = ref<EdgeData[]>([
  { id: "e1", from: { id: "kanban", port: "bottom" }, to: { id: "apps", port: "top" } },
  { id: "e2", from: { id: "form", port: "bottom" }, to: { id: "apps", port: "top" } },
  { id: "e3", from: { id: "pdf", port: "bottom" }, to: { id: "apps", port: "top" } },
  { id: "e4", from: { id: "lookup", port: "bottom" }, to: { id: "apps", port: "top" } },
  { id: "e5", from: { id: "apps", port: "bottom" }, to: { id: "bridge", port: "top" } },
  { id: "e6", from: { id: "bridge", port: "bottom" }, to: { id: "client", port: "top" } },
  { id: "e7", from: { id: "client", port: "bottom" }, to: { id: "out-1", port: "top" } },
  { id: "e8", from: { id: "client", port: "bottom" }, to: { id: "out-2", port: "top" } },
  { id: "e9", from: { id: "client", port: "bottom" }, to: { id: "out-3", port: "top" } },
  { id: "e10", from: { id: "client", port: "bottom" }, to: { id: "out-4", port: "top" } },
  { id: "e11", from: { id: "client", port: "bottom" }, to: { id: "out-5", port: "top" } },
]);

const colorOf = (node: Node) => node.color;

const selected = ref<string>();
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)" width="100%">
    <div style="position: relative; width: 100%; height: 36rem; overflow: hidden; border-radius: var(--radius-12)">
      <Diagram
        v-model:nodes="nodes"
        v-model:edges="edges"
        :config="{ locale: 'en', color: 'var(--pink-500)' }"
        @node-click="(node) => (selected = String(node.id))"
      >
        <template #node="{ node }">
          <span v-if="colorOf(node)" class="node-shape" :style="{ background: colorOf(node) }" />
          <span v-else class="node-box" :class="{ 'is-accent': node.id === 'apps' }">
            <span class="node-box-icon">
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="2.5" y="3.5" width="11" height="9" rx="1.5" stroke="currentColor" stroke-width="1.4" />
                <path d="M5 7.5h6M5 10h4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
              </svg>
            </span>
            <span>{{ node.data }}</span>
          </span>
        </template>
      </Diagram>
    </div>
    <span style="font-size: 0.8rem; color: var(--gray-500)">
      {{
        selected
          ? `Clicked ${selected}`
          : "Drag ports to connect. Drop on empty canvas to add a node. Grab a wire to reconnect or disconnect."
      }}
    </span>
  </Flex>
</template>
