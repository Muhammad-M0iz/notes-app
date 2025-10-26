import { useRef, useState, useEffect } from 'react';
import { Editor } from '@tinymce/tinymce-react';
import {
  useCreateNoteMutation,
  useUpdateNoteMutation,
} from '../hooks/useNotes';
import type { Note } from '../types';
import Modal from './ui/Modal';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
// 1. Import the hook
import { useTheme } from '../hooks/useTheme';

interface NoteEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventId: string;
  noteToEdit?: Note | null;
}

const TINYMCE_API_KEY = import.meta.env.VITE_TINYMCE_API_KEY;

export default function NoteEditorModal({
  isOpen,
  onClose,
  eventId,
  noteToEdit,
}: NoteEditorModalProps) {
  const isEditMode = Boolean(noteToEdit);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const editorRef = useRef<any>(null);
  // 2. Get the current theme
  const { theme } = useTheme();

  const [title, setTitle] = useState('');
  const [color, setColor] = useState('#ffffff');

  const createNote = useCreateNoteMutation(eventId);
  const updateNote = useUpdateNoteMutation(eventId);

  useEffect(() => {
    if (isOpen) {
      setTitle(noteToEdit?.title || '');
      setColor(noteToEdit?.color || '#ffffff');
      if (editorRef.current) {
        editorRef.current.setContent(noteToEdit?.content || '');
      }
    }
  }, [isOpen, noteToEdit]);

  const handleSubmit = () => {
    if (!editorRef.current) return;

    const content = editorRef.current.getContent();
    if (!content) {
      alert('Content cannot be empty.');
      return;
    }

    const payload = {
      title: title || null,
      content,
      color,
    };

    if (isEditMode && noteToEdit) {
      updateNote.mutate(
        { noteId: noteToEdit._id, payload },
        { onSuccess: onClose }
      );
    } else {
      createNote.mutate(payload, { onSuccess: onClose });
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? 'Edit Note' : 'Create Note'}
      size="large"
    >
      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <label htmlFor="title" className="block text-sm font-medium mb-1">
              Title
            </label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Note title"
            />
          </div>
          <div>
            <label htmlFor="color" className="block text-sm font-medium mb-1">
              Color
            </label>
            <Input
              id="color"
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-12 h-10 p-1"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Content</label>
          <Editor
            // 3. Add key={theme} to force re-render on theme change
            key={theme}
            apiKey={TINYMCE_API_KEY}
            onInit={(_evt, editor) => (editorRef.current = editor)}
            initialValue={noteToEdit?.content || ''}
            init={{
              height: 300,
              menubar: false,
              plugins:
                'anchor autolink charmap codesample link lists searchreplace table visualblocks wordcount',
              toolbar:
                'undo redo | blocks | ' +
                'bold italic forecolor | alignleft aligncenter ' +
                'alignright alignjustify | bullist numlist outdent indent | ' +
                'removeformat',
              content_style:
                'body { font-family:Inter,Helvetica,Arial,sans-serif; font-size:14px }',
              // 4. Set skin and CSS based on theme
              skin: theme === 'dark' ? 'oxide-dark' : 'oxide',
              content_css: theme === 'dark' ? 'dark' : 'default',
            }}
          />
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={createNote.isPending || updateNote.isPending}
          >
            {isEditMode ? 'Save Changes' : 'Create Note'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}