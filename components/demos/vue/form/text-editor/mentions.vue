<script setup lang="ts">
import { ref } from "vue";
import { TextEditor } from "@harjs/vue-ui";

type Person = { id: number; name: string };

const people: Person[] = [
  { id: 1, name: "Ahmet Çelik" },
  { id: 2, name: "Ali Koç" },
  { id: 3, name: "Ayşe Yılmaz" },
  { id: 4, name: "Caner Aksoy" },
  { id: 5, name: "Elif Kaya" },
  { id: 6, name: "Emre Yıldız" },
  { id: 7, name: "Fatma Öztürk" },
  { id: 8, name: "Hatice Aydın" },
  { id: 9, name: "Mehmet Demir" },
  { id: 10, name: "Merve Özdemir" },
  { id: 11, name: "Mustafa Arslan" },
  { id: 12, name: "Zeynep Şahin" },
];

const value = ref("<p>Type @ to mention someone</p>");
const tagged = ref<Person[]>([]);
</script>

<template>
  <TextEditor
    v-model="value"
    placeholder="Write a note"
    :height="200"
    :config="{ locale: 'en' }"
    :dynamic-list="{ triggerKey: '@', color: 'purple', render: { display: 'name', items: people } }"
    @tagged="(items: Person[]) => (tagged = items)"
  />
  <p v-if="tagged.length > 0" style="margin-top: 12px; color: var(--gray-600); font-size: 13px">
    Mentioned: {{ tagged.map((person) => person.name).join(", ") }}
  </p>
</template>
