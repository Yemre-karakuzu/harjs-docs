<script setup lang="ts">
import { h } from "vue";
import { Button, GridSystem, Icon } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="flex-start" gap="var(--space-24)">
    <Button.Split :icon="{ element: h(Icon, { icon: 'Floppy-Fill', size: 20 }) }">
      Save draft
      <Button :icon="{ element: h(Icon, { icon: 'Front', size: 20 }) }">Save a copy</Button>
      <Button :icon="{ element: h(Icon, { icon: 'Folder', size: 20 }) }">Save to folder</Button>
      <Button :icon="{ element: h(Icon, { icon: 'Download', size: 20 }) }">Export</Button>
    </Button.Split>
    <Button.Split variant="filled" color="primary">
      Publish
      <Button>Publish later</Button>
      <Button>Schedule</Button>
    </Button.Split>
  </Flex>
</template>
