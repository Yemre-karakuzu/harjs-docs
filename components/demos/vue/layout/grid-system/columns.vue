<script setup lang="ts">
import { GridSystem } from "@harjs/vue-ui";

const { Row, Column } = GridSystem;
</script>

<template>
  <Row>
    <Column :size="{ xs: 12, md: 6 }"><span class="docs-grid-cell">md 6</span></Column>
    <Column :size="{ xs: 12, md: 6 }"><span class="docs-grid-cell">md 6</span></Column>
    <Column :size="{ xs: 12, md: 4 }"><span class="docs-grid-cell">md 4</span></Column>
    <Column :size="{ xs: 12, md: 4 }"><span class="docs-grid-cell">md 4</span></Column>
    <Column :size="{ xs: 12, md: 4 }"><span class="docs-grid-cell">md 4</span></Column>
  </Row>
  <Row>
    <Column :size="3"><span class="docs-grid-cell">3</span></Column>
    <Column :size="3"><span class="docs-grid-cell">3</span></Column>
    <Column :size="3"><span class="docs-grid-cell">3</span></Column>
    <Column :size="3"><span class="docs-grid-cell">3</span></Column>
  </Row>
</template>
