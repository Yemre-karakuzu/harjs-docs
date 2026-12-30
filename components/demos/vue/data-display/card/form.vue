<script setup lang="ts">
import { ref } from "vue";
import { Button, Card, Checkbox, GridSystem, Input, Select } from "@harjs/vue-ui";
import type { Option } from "@harjs/vue-ui/types";

const { Flex } = GridSystem;

const roles: Option[] = [
  { value: "editor", text: "Editor" },
  { value: "viewer", text: "Viewer" },
  { value: "admin", text: "Admin" },
];

const name = ref("");
const email = ref("");
const role = ref<Option | undefined>(roles[0]);
const notify = ref(true);
</script>

<template>
  <Card title="Invite teammate">
    <template #actions><Button variant="borderless" color="gray" size="sm" type="button">Cancel</Button></template>
    <form @submit.prevent>
      <Flex flex-direction="column" gap="var(--space-16)">
        <Input v-model="name" placeholder="Full name">
          <Input.Icon position="start">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="5.25" r="2.5" stroke="currentColor" stroke-width="1.5" />
              <path
                d="M3.25 13.25c.7-2.15 2.4-3.25 4.75-3.25s4.05 1.1 4.75 3.25"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
          </Input.Icon>
        </Input>
        <Input v-model="email" placeholder="Email" type="email">
          <Input.Icon position="start">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="2.25" y="3.75" width="11.5" height="8.5" rx="1.25" stroke="currentColor" stroke-width="1.5" />
              <path
                d="M3 4.5 8 8.25 13 4.5"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </Input.Icon>
        </Input>
        <Select v-model="role" placeholder="Role" :options="roles" />
        <Checkbox v-model="notify" label="Send an invite email" />
        <Button type="submit" color="primary" full-width>Send invite</Button>
      </Flex>
    </form>
  </Card>
</template>
