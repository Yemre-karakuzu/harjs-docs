<script setup lang="ts">
import { h } from "vue";
import { GridSystem, Icon, SegmentedControl } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <div style="width: 100%; max-width: 456px">
    <Flex flex-direction="column" align-items="stretch" gap="var(--space-24)" width="100%">
      <SegmentedControl
        aria-label="Layout"
        style="width: 120px; align-self: flex-start"
        :options="[
          {
            value: 'grid',
            icon: h(Icon, { icon: 'SquaresFour' }),
            'aria-label': 'Grid',
          },
          {
            value: 'list',
            icon: h(Icon, { icon: 'ListBullets' }),
            'aria-label': 'List',
          },
        ]"
      />
      <SegmentedControl
        aria-label="Delivery method"
        :options="[
          { value: 'email', icon: h(Icon, { icon: 'Envelope' }), label: 'Email' },
          { value: 'push', icon: h(Icon, { icon: 'Bell' }), label: 'Push' },
        ]"
      />
    </Flex>
  </div>
</template>
