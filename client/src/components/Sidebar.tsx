import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Plus, Folder, Loader2 } from 'lucide-react';
import { useEventsQuery } from '../hooks/useEvents';
import CreateEventModal from './CreateEventModal';
// 1. Import the new component
import { ThemeToggle } from './ThemeToggle';

export default function Sidebar() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const eventsQuery = useEventsQuery();

  return (
    <aside className="w-64 h-full bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-4 flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Events</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700"
          title="Create new event"
        >
          <Plus size={20} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto">
        {eventsQuery.isLoading && (
          <div className="flex items-center justify-center p-4">
            <Loader2 size={20} className="animate-spin" />
          </div>
        )}
        {eventsQuery.isSuccess && (
          <ul>
            {eventsQuery.data.map((event) => (
              <li key={event._id}>
                <NavLink
                  to={`/events/${event._id}`}
                  className={({ isActive }) =>
                    `flex items-center p-2 rounded-md w-full text-left ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`
                  }
                >
                  <Folder size={18} className="mr-3" />
                  <span className="truncate">{event.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </nav>

      {/* 2. Add the toggle button at the bottom */}
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <ThemeToggle />
      </div>

      <CreateEventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </aside>
  );
}