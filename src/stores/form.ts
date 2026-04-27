import { defineStore } from 'pinia';
import { computed } from 'vue';
import { useForm, getInput } from '@formisch/vue';
import * as v from 'valibot';

const FormSchema = v.object({
  firstName: v.string(),
  lastName: v.string()
});

export const useFormStore = defineStore('form', () => {
  const form = useForm({
    schema: FormSchema,
    initialInput: {
      firstName: 'firstName',
      lastName: 'lastName'
    }
  });
  const formValues = computed(() => getInput(form));

  const fullName = computed(() => `${formValues.value.firstName} ${formValues.value.lastName}`);

  return {
    form, // Important part here
    formValues,
    fullName
  };
});
