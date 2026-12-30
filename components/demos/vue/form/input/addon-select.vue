<script setup lang="ts">
import { ref } from "vue";
import { Button, GridSystem, Input, Select } from "@harjs/vue-ui";
import type { Option } from "@harjs/vue-ui/types";

const { Flex } = GridSystem;

const protocols: Option[] = [
  { value: "https", text: "https://" },
  { value: "http", text: "http://" },
];

const currencies: Option[] = [
  { value: "TRY", text: "TRY" },
  { value: "USD", text: "USD" },
  { value: "EUR", text: "EUR" },
];

const units: Option[] = [
  { value: "kg", text: "kg" },
  { value: "lb", text: "lb" },
  { value: "g", text: "g" },
];

const protocol = ref<Option | undefined>(protocols[0]);
const currency = ref<Option | undefined>(currencies[0]);
const unit = ref<Option | undefined>(units[0]);
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Input placeholder="harjs.design">
      <Input.AddonBefore>
        <Select
          v-model="protocol"
          variant="outlined"
          color="gray"
          :options="protocols"
          :config="{ clear: false }"
          style="width: 118px"
        />
      </Input.AddonBefore>
      <Input.AddonAfter><Button color="primary">Go</Button></Input.AddonAfter>
    </Input>
    <Input placeholder="Amount">
      <Input.AddonBefore>
        <Select
          v-model="currency"
          variant="outlined"
          color="gray"
          :options="currencies"
          :config="{ clear: false }"
          style="width: 120px"
        />
      </Input.AddonBefore>
    </Input>
    <Input placeholder="Weight">
      <Input.AddonAfter>
        <Select
          v-model="unit"
          variant="outlined"
          color="gray"
          :options="units"
          :config="{ clear: false }"
          style="width: 108px"
        />
      </Input.AddonAfter>
    </Input>
  </Flex>
</template>
