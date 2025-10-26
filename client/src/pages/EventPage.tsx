import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Plus, Search, Loader2 } from 'lucide-react';
import { useEventNotesQuery } from '../hooks/useNotes';
import { useDebounce } from '../hooks/useDebounce';
import NoteCard from '../components/NoteCard';
import NoteEditorModal from '../components/NoteEditorModal';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export default function EventPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const [isModalOpen, setIsModalOpen] = useState(false); // For 'Create' modal

  // --- Search State ---
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  // ---

  // Pass the debounced search term to the query
  const notesQuery = useEventNotesQuery(eventId, {
    order: 'desc',
    search: debouncedSearchTerm,
  });

  const handleOpenCreateModal = () => {
    setIsModalOpen(true);
  };

  return (
    <div className="container mx-auto max-w-6xl">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Notes</h1>
        <Button onClick={handleOpenCreateModal}>
          <Plus size={18} className="mr-2" />
          Create Note
        </Button>
      </div>

      {/* --- Search Input Field --- */}
      <div className="mb-6 relative">
        <Input
          placeholder="Search notes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10" // Add padding for the icon
        />
        <Search
          size={20}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
        />
        {/* Show a subtle loader in the input when fetching */}
        {notesQuery.isFetching && !notesQuery.isLoading && (
          <Loader2
            size={20}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 animate-spin"
          />
        )}
      </div>
      {/* --- End Search Input Field --- */}

      {notesQuery.isLoading && <p className="text-center">Loading notes...</p>}
      {notesQuery.isError && (
        <p className="text-center text-red-500">Error loading notes.</p>
      )}

      {notesQuery.isSuccess && (
        <>
          {notesQuery.data.length === 0 ? (
            <p className="text-gray-500 text-center">
              {debouncedSearchTerm
                ? `No notes found for "${debouncedSearchTerm}".`
                : 'No notes created yet. Click "Create Note" to start!'}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {notesQuery.data.map((note) => (
                <NoteCard key={note._id} note={note} />
              ))}
            </div>
          )}
        </>
      )}

      {/* This modal is now only for CREATING notes */}
      {eventId && (
        <NoteEditorModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          eventId={eventId}
        />
      )}
    </div>
  );
}