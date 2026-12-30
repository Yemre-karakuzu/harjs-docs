<script setup lang="ts">
import { h, ref } from "vue";
import { Radio } from "@harjs/vue-ui";

const ShieldIcon = () =>
  h("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": true }, [
    h("path", {
      d: "M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3z",
      stroke: "currentColor",
      "stroke-width": "1.75",
      "stroke-linejoin": "round",
    }),
    h("path", {
      d: "M9 12l2 2 4-4",
      stroke: "currentColor",
      "stroke-width": "1.75",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    }),
  ]);

const UserIcon = () =>
  h("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": true }, [
    h("circle", { cx: "12", cy: "8", r: "3.25", stroke: "currentColor", "stroke-width": "1.75" }),
    h("path", {
      d: "M5.5 19c1.2-3 3.5-4.5 6.5-4.5s5.3 1.5 6.5 4.5",
      stroke: "currentColor",
      "stroke-width": "1.75",
      "stroke-linecap": "round",
    }),
  ]);

const GlobeIcon = () =>
  h("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": true }, [
    h("circle", { cx: "12", cy: "12", r: "8", stroke: "currentColor", "stroke-width": "1.75" }),
    h("path", {
      d: "M4 12h16M12 4c2.5 2.8 3.8 5.8 3.8 8S14.5 17.2 12 20c-2.5-2.8-3.8-5.8-3.8-8S9.5 6.8 12 4z",
      stroke: "currentColor",
      "stroke-width": "1.75",
    }),
  ]);

const LockIcon = () =>
  h("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": true }, [
    h("rect", { x: "5", y: "11", width: "14", height: "10", rx: "2", stroke: "currentColor", "stroke-width": "1.75" }),
    h("path", {
      d: "M8 11V8a4 4 0 0 1 8 0v3",
      stroke: "currentColor",
      "stroke-width": "1.75",
      "stroke-linecap": "round",
    }),
  ]);

const role = ref("admin");
</script>

<template>
  <Radio.Group v-model="role" orientation="horizontal" :columns="3">
    <Radio.Card value="admin" title="Admin" description="Give full access">
      <template #icon><ShieldIcon /></template>
    </Radio.Card>
    <Radio.Card value="user" title="User" description="Give limited access">
      <template #icon><UserIcon /></template>
    </Radio.Card>
    <Radio.Card value="guest" title="Guest" description="Give read-only access">
      <template #icon><GlobeIcon /></template>
    </Radio.Card>
    <Radio.Card value="blocked" title="Blocked" description="No access">
      <template #icon><LockIcon /></template>
    </Radio.Card>
  </Radio.Group>
</template>
