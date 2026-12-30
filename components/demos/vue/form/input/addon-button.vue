<script setup lang="ts">
import { ref } from "vue";
import { Button, GridSystem, Input } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const URL = "https://harjs.design";

const copied = ref(false);

const handleCopy = () => {
  void navigator.clipboard.writeText(URL);
  copied.value = true;
};
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Input placeholder="Search docs">
      <Input.Icon position="start">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="4.25" stroke="currentColor" stroke-width="1.5" />
          <path d="M10.5 10.5 13.5 13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </svg>
      </Input.Icon>
      <Input.AddonAfter><Button color="primary">Search</Button></Input.AddonAfter>
    </Input>
    <Input :model-value="URL" readonly>
      <Input.AddonAfter>
        <Button variant="outlined" color="gray" @click="handleCopy">{{ copied ? "Copied" : "Copy" }}</Button>
      </Input.AddonAfter>
    </Input>
    <Input placeholder="you@company.com" type="email">
      <Input.AddonAfter><Button color="primary" variant="outlined">Subscribe</Button></Input.AddonAfter>
    </Input>
  </Flex>
</template>
