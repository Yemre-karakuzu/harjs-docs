<script setup lang="ts">
import { h, ref } from "vue";
import { GridSystem, Switch } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const dark = ref(false);
const available = ref(true);
const stroke = { fill: "none", stroke: "currentColor", "stroke-width": 1.5, "stroke-linecap": "round" };

const SunIcon = () =>
  h("svg", { viewBox: "0 0 16 16", "aria-hidden": true, ...stroke }, [
    h("circle", { cx: 8, cy: 8, r: 2.25 }),
    h("path", {
      d: "M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.4 3.4l1.06 1.06M11.54 11.54l1.06 1.06M3.4 12.6l1.06-1.06M11.54 4.46l1.06-1.06",
    }),
  ]);

const MoonIcon = () =>
  h("svg", { viewBox: "0 0 16 16", "aria-hidden": true, ...stroke, "stroke-linejoin": "round" }, [
    h("path", { d: "M13.25 9.15A5.25 5.25 0 0 1 6.85 2.75 5.5 5.5 0 1 0 13.25 9.15Z" }),
  ]);

const CheckIcon = () =>
  h("svg", { viewBox: "0 0 16 16", "aria-hidden": true, ...stroke, "stroke-width": 1.75, "stroke-linejoin": "round" }, [
    h("path", { d: "M3.5 8.5 6.5 11.5 12.5 4.5" }),
  ]);

const CloseIcon = () =>
  h("svg", { viewBox: "0 0 16 16", "aria-hidden": true, ...stroke, "stroke-width": 1.75 }, [
    h("path", { d: "M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5" }),
  ]);
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-16)">
    <Switch v-model="dark" label="Dark mode" :icon="{ checked: h(MoonIcon), unchecked: h(SunIcon) }" />
    <Switch
      v-model="available"
      label="Available"
      color="green"
      :icon="{ checked: h(CheckIcon), unchecked: h(CloseIcon) }"
    />
  </Flex>
</template>
