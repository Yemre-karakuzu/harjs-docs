<script setup lang="ts">
import { h } from "vue";
import { Button, GridSystem, Icon } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" align-items="flex-start" gap="var(--space-24)">
    <Button.Group aria-label="Document actions">
      <Button :icon="{ element: h(Icon, { icon: 'Floppy-Fill', size: 20 }) }">Save draft</Button>
      <Button :icon="{ element: h(Icon, { icon: 'Export', size: 20 }) }">Share</Button>
      <Button shape="square" aria-label="More options" :icon="{ element: h(Icon, { icon: 'DotsThree', size: 20 }) }" />
    </Button.Group>
    <Button.Group aria-label="Page actions">
      <Button :icon="{ element: h(Icon, { icon: 'CaretLeft', size: 20 }) }">Previous</Button>
      <Button :icon="{ element: h(Icon, { icon: 'CaretRight', size: 20 }), position: 'end' }">Next</Button>
    </Button.Group>
    <Button.Group aria-label="Paragraph alignment actions">
      <Button
        shape="square"
        aria-label="Align left"
        :icon="{ element: h(Icon, { icon: 'TextAlingLeft', size: 20 }) }"
      />
      <Button
        shape="square"
        aria-label="Align center"
        :icon="{ element: h(Icon, { icon: 'TextAlingCenter', size: 20 }) }"
      />
      <Button
        shape="square"
        aria-label="Align right"
        :icon="{ element: h(Icon, { icon: 'TextAlingRight', size: 20 }) }"
      />
    </Button.Group>
  </Flex>
</template>
