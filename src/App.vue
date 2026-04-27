<script setup lang="ts">
import { useFormStore } from '@/stores/form.ts';
import { setInput, Form, Field } from '@formisch/vue';
//import { storeToRefs } from 'pinia';

const formStore = useFormStore();
//const { form } = storeToRefs(formStore); // It would be great to get support for this Pinia API as well.

// doesn't work
setInput(formStore.form, {
  path: ['firstName'],
  input: 'newFirstName'
});
</script>

<template>
  <!-- works -->
  <pre>formValues: {{ formStore.formValues }}</pre>
  <pre>fullName: {{ formStore.fullName }}</pre>

  <!-- doesn't work -->
  <Form :of="formStore.form" @submit="() => {}">
    <Field :of="formStore.form" :path="['firstName']" v-slot="field">
      <input type="text" v-bind="field.props" v-model="field.input" />
    </Field>
  </Form>
</template>

<style scoped></style>
