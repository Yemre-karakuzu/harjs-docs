<script setup lang="ts">
import { h } from "vue";
import { Button, GridSystem, Icon } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="flex-start" gap="var(--space-16)">
    <Button.Action>
      <Button :icon="{ element: h(Icon, { icon: 'Folder', size: 20 }) }">Open details</Button>
      <Button :icon="{ element: h(Icon, { icon: 'Export', size: 20 }) }">Share project</Button>
      <Button :icon="{ element: h(Icon, { icon: 'Front', size: 20 }) }">Duplicate project</Button>
      <Button color="red" :icon="{ element: h(Icon, { icon: 'Trash-Fill', size: 20 }) }">Delete project</Button>
    </Button.Action>
    <Button.Action title="Actions" :_icon="{ element: h(Icon, { icon: 'ChevronDown', size: 16 }), position: 'end' }">
      <Button :icon="{ element: h(Icon, { icon: 'Download', size: 20 }) }">Download</Button>
      <Button :icon="{ element: h(Icon, { icon: 'Upload', size: 20 }) }">Upload</Button>
    </Button.Action>
  </Flex>
</template>
