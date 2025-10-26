import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useCreateEventMutation } from '../hooks/useEvents';
import { eventSchema } from '../schema/event.schema';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import Modal from './ui/Modal';
import { getErrorMessage } from '../utils/error';

interface CreateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreateEventModal({
  isOpen,
  onClose,
}: CreateEventModalProps) {
  const createEvent = useCreateEventMutation();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Event">
      <Formik
        initialValues={{ name: '' }}
        validationSchema={eventSchema}
        onSubmit={(values, { setSubmitting, resetForm, setStatus }) => {
          createEvent.mutate(values.name, {
            onSuccess: () => {
              resetForm();
              onClose();
            },
            onError: (error) => {
              setStatus(getErrorMessage(error));
            },
            onSettled: () => {
              setSubmitting(false);
            },
          });
        }}
      >
        {({ isSubmitting, status }) => (
          <Form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">
                Event Name
              </label>
              <Field
                as={Input}
                id="name"
                name="name"
                placeholder="e.g. Side Hustle"
              />
              <ErrorMessage
                name="name"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {status && (
              <p className="text-red-500 text-sm text-center">{status}</p>
            )}

            <div className="flex justify-end space-x-3">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Creating...' : 'Create'}
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </Modal>
  );
}