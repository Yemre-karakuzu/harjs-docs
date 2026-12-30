<script setup lang="ts">
import { GridSystem } from "@harjs/vue-ui";

const { Grid } = GridSystem;
</script>

<template>
  <Grid :columns="4" gap="var(--space-12)" width="100%">
    <Grid.Item :col-span="2"><span class="docs-grid-cell">Span 2</span></Grid.Item>
    <span class="docs-grid-cell">One</span>
    <span class="docs-grid-cell">Two</span>
    <Grid.Item :col-span="3"><span class="docs-grid-cell">Span 3</span></Grid.Item>
    <span class="docs-grid-cell">Four</span>
  </Grid>
</template>
