<script setup lang="ts">
import { useFormStore } from '@/stores/form.ts';
import { setInput } from '@formisch/vue';

const formStore = useFormStore();

// Doesn't work
setInput(formStore.form, {
  path: ['firstName'],
  input: 'newFirstName'
});
</script>

<template>
  <!-- is working -->
  <pre>formValues: {{ formStore.formValues }}</pre>
  <pre>fullName: {{ formStore.fullName }}</pre>
</template>

<style scoped></style>
