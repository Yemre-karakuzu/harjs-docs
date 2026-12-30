<script setup lang="ts">
import { ref } from "vue";
import { Button, GridSystem, Rating } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const value = ref(0);
const submitted = ref(false);
</script>

<template>
  <!-- novalidate: tarayıcı uyarısı yerine bileşenin doğrulama metni gösterilir -->
  <form novalidate @submit.prevent="submitted = true">
    <Flex flex-direction="column" align-items="flex-start" gap="var(--space-16)">
      <Rating
        v-model="value"
        label="Overall rating"
        name="rating"
        required
        :validation="submitted && !value ? { text: 'Select a rating' } : undefined"
        :config="{ locale: 'en' }"
      />
      <Button type="submit" size="sm">Submit</Button>
    </Flex>
  </form>
</template>
