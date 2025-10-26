import * as yup from 'yup';

export const eventSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(3, 'Name must be at least 3 characters')
    .required('Event name is required'),
});

// You can add a schema for notes here too if needed
export const noteSchema = yup.object({
  title: yup.string().trim().optional(),
  content: yup.string().trim().required('Content is required'),
  color: yup.string().trim().optional(),
});