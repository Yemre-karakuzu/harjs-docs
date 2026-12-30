<script setup lang="ts">
import { GridSystem } from "@harjs/vue-ui";

const { Grid } = GridSystem;
</script>

<template>
  <Grid :columns="3" gap="var(--space-12)" width="100%">
    <Grid.Item :row-span="2"><span class="docs-grid-cell">Row 2</span></Grid.Item>
    <span class="docs-grid-cell">One</span>
    <span class="docs-grid-cell">Two</span>
    <span class="docs-grid-cell">Three</span>
    <span class="docs-grid-cell">Four</span>
  </Grid>
</template>
