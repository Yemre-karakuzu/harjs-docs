<script setup lang="ts">
import { ref } from "vue";
import { Upload } from "@harjs/vue-ui";
import type { UploadRequestOption } from "@harjs/vue-ui/types";

const createFile = (name: string, type: string, size = 2048) =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

const files = ref<File[]>([
  createFile("q3-brief.pdf", "application/pdf", 184_320),
  createFile("brand.png", "image/png", 48_128),
  createFile("invoice-fail.pdf", "application/pdf", 22_016),
]);

const handleRequest = ({ file, onProgress, onSuccess, onError }: UploadRequestOption) => {
  let percent = 0;
  const timer = window.setInterval(() => {
    percent += 8;

    if (file.name.includes("fail") && percent >= 40) {
      window.clearInterval(timer);
      onError(new Error("Upload failed"));
      return;
    }

    onProgress(percent);

    if (percent >= 100) {
      window.clearInterval(timer);
      onSuccess();
    }
  }, 160);
};
</script>

<template>
  <Upload v-model="files" text="Upload files" multiple :on-request="handleRequest" />
</template>
