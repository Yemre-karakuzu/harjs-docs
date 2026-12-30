<script setup lang="ts">
import { ref } from "vue";
import { Button, GridSystem, Input, Pagination, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const page = ref(1);
const perPage = ref(10);
const total = ref(250);

// Boş ya da geçersiz metin 0 kayıt sayılır.
const handleTotal = (value: string) => {
  const next = Number(value);
  total.value = Number.isFinite(next) && next >= 0 ? next : 0;
  page.value = 1;
};
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)">
    <Flex gap="var(--space-8)" flex-wrap="wrap">
      <Button
        v-for="count in [10, 100, 1000]"
        :key="count"
        variant="outlined"
        color="gray"
        size="sm"
        @click="total = count"
      >
        {{ count }} records
      </Button>
    </Flex>
    <Input type="number" size="sm" :model-value="String(total)" @update:model-value="handleTotal" />
    <Pagination v-model="page" v-model:per-page="perPage" :total-records="total" locale="en" show-quick-jumper />
    <Paragraph size="sm" color="gray-600">Page {{ page }} · {{ perPage }} per page · {{ total }} records</Paragraph>
  </Flex>
</template>
