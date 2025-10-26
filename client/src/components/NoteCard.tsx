import parse from 'html-react-parser';
import { Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import type { Note } from '../types';
import { useDeleteNoteMutation } from '../hooks/useNotes';

interface NoteCardProps {
  note: Note;
}

export default function NoteCard({ note }: NoteCardProps) {
  const { eventId } = useParams<{ eventId: string }>();
  const deleteMutation = useDeleteNoteMutation(eventId!);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent link navigation
    e.preventDefault(); // Prevent link navigation

    if (window.confirm('Are you sure you want to delete this note?')) {
      deleteMutation.mutate(note._id);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
    >
      <Link
        to={`/events/${eventId}/notes/${note._id}`}
        className="block bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-600 transition-all"
      >
        <div className="p-5">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center min-w-0">
              <span
                className="w-3 h-3 rounded-full mr-3 border dark:border-gray-600 shrink-0"
                style={{ backgroundColor: note.color || '#ffffff' }}
              />
              <h3 className="text-lg font-semibold truncate">
                {note.title || 'Untitled'}
              </h3>
            </div>
            <button
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className="p-1 text-gray-500 hover:text-red-500 disabled:opacity-50 z-10 relative"
              title="Delete note"
            >
              <Trash2 size={16} />
            </button>
          </div>
          {/* Remove scrollbar and add fade effect */}
          <div className="prose prose-sm dark:prose-invert max-h-48 overflow-hidden relative">
            {parse(note.content)}
            <div className="absolute bottom-0 left-0 w-full h-12 bg-linear-to-t from-white dark:from-gray-800 to-transparent pointer-events-none" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}