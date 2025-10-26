import { FolderOpen } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-gray-500">
      <FolderOpen size={48} className="mb-4" />
      <h2 className="text-xl font-semibold">No Event Selected</h2>
      <p>Please select an event from the sidebar or create a new one.</p>
    </div>
  );
}