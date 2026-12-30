<script setup lang="ts">
import { Alert } from "@harjs/vue-ui";
</script>

<template>
  <Alert
    status="danger"
    :message="[
      'Fix these fields before publishing.',
      ['Title must be unique.', 'Slug is already taken.'],
      'Cover image is missing.',
      ['Use 1600×900 or larger.', 'Keep the file under 1.5 MB.'],
    ]"
  />
</template>
