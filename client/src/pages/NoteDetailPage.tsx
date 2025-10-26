import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEventNoteQuery, useDeleteNoteMutation } from '../hooks/useNotes';
import { useSummarizeNote } from '../hooks/useSummarize';
import parse from 'html-react-parser';
import { ArrowLeft, Loader2, Pencil, Trash2, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import NoteEditorModal from '../components/NoteEditorModal';
import { getErrorMessage } from '../utils/error';
import { toast } from 'react-toastify';

export default function NoteDetailPage() {
  const { eventId, noteId } = useParams<{
    eventId: string;
    noteId: string;
  }>();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);

  const noteQuery = useEventNoteQuery(eventId, noteId);
  const deleteMutation = useDeleteNoteMutation(eventId!);
  const summarizeMutation = useSummarizeNote();

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      deleteMutation.mutate(noteId!, {
        onSuccess: () => {
          navigate(`/events/${eventId}`);
        },
      });
    }
  };

  const handleSummarize = () => {
    if (noteId) {
      summarizeMutation.mutate(noteId, {
        onSuccess: (summary) => {
          setSummary(summary);
        },
        onError: (error) => {
          console.error('Summarization failed:', error);
          toast.error(getErrorMessage(error, 'Failed to summarize note. Please try again later.'));
        },
      });
    }
  };

  if (noteQuery.isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 size={32} className="animate-spin" />
      </div>
    );
  }

  if (noteQuery.isError || !noteQuery.data) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <p className="text-red-500 mb-4">Error loading note.</p>
        <Button
          variant="outline"
          onClick={() => navigate(`/events/${eventId}`)}
        >
          <ArrowLeft size={18} className="mr-2" />
          Back to Event
        </Button>
      </div>
    );
  }

  const { data: note } = noteQuery;

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        to={`/events/${eventId}`}
        className="inline-flex items-center text-blue-600 hover:underline mb-4"
      >
        <ArrowLeft size={18} className="mr-2" />
        Back to event
      </Link>

      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center min-w-0">
          <span
            className="w-4 h-4 rounded-full mr-3 border dark:border-gray-600 shrink-0"
            style={{ backgroundColor: note.color || '#ffffff' }}
          />
          <h1 className="text-3xl font-bold truncate">
            {note.title || 'Untitled'}
          </h1>
        </div>
        <div className="flex space-x-2 -shrink-0 ml-4">
          <Button
            variant="outline"
            onClick={handleSummarize}
            disabled={summarizeMutation.isPending}
            title="Summarize note with AI"
            className="text-blue-600 border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20"
          >
            <Sparkles size={16} className="mr-2" />
            {summarizeMutation.isPending ? 'Summarizing...' : 'Summarize'}
          </Button>
          <Button
            variant="outline"
            onClick={() => setIsModalOpen(true)}
            title="Edit note"
          >
            <Pencil size={16} className="mr-2" />
            Edit
          </Button>
          <Button
            variant="outline"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            className="text-red-600 border-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
            title="Delete note"
          >
            <Trash2 size={16} className="mr-2" />
            Delete
          </Button>
        </div>
      </div>

      {summary && (
        <div className="mb-6 bg-linear-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
          <div className="flex items-center mb-3">
            <Sparkles size={20} className="text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200">AI Summary</h3>
          </div>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{summary}</p>
        </div>
      )}

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 min-h-[400px]">
        <div className="prose prose-lg dark:prose-invert max-w-none">
          {parse(note.content)}
        </div>
      </div>

      {eventId && (
        <NoteEditorModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          eventId={eventId}
          noteToEdit={note}
        />
      )}
    </div>
  );
}