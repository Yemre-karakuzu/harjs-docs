<script setup lang="ts">
import { computed, ref } from "vue";
import { Card, Diagram, DnD } from "@harjs/vue-ui";
import type { EdgeData, NodeData } from "@harjs/vue-ui/types";

type Step = { id: string; title: string; hint: string };

const steps = ref<Step[]>([
  { id: "collect", title: "Collect", hint: "Requirements" },
  { id: "review", title: "Review", hint: "Design + API" },
  { id: "ship", title: "Ship", hint: "Release" },
]);

const nodes = computed<NodeData[]>(() =>
  steps.value.map((step, index) => ({
    id: step.id,
    position: { x: 28 + index * 200, y: 48 },
    data: `${step.title} · ${step.hint}`,
  })),
);

const edges = computed<EdgeData[]>(() =>
  steps.value.slice(1).map((step, index) => ({
    id: `e-${steps.value[index].id}-${step.id}`,
    from: { id: steps.value[index].id, port: "right" },
    to: { id: step.id, port: "left" },
  })),
);
</script>

<template>
  <div style="display: flex; gap: var(--space-16); width: 100%; height: 25rem">
    <div
      style="position: relative; flex: 1; min-width: 0; height: 100%; overflow: hidden; border-radius: var(--radius-12)"
    >
      <Diagram :nodes="nodes" :edges="edges" :config="{ locale: 'en', color: 'var(--pink-500)' }">
        <template #node="{ node }">
          <span class="node-box">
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
    <div style="flex-shrink: 0; width: 14.5rem; height: 100%; overflow: auto">
      <Card title="Order" variant="outlined" color="gray-500" :border="{ radius: '12' }">
        <DnD v-model:data="steps" :item-key="(item) => item.id">
          <template #item="{ item, index }">
            <Card :title="`${index + 1}. ${item.title}`" variant="surface" color="gray-500" :border="{ radius: '8' }">
              {{ item.hint }}
            </Card>
          </template>
        </DnD>
      </Card>
    </div>
  </div>
</template>
