import { Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import EventPage from './pages/EventPage';
import HomePage from './pages/HomePage';
import NoteDetailPage from './pages/NoteDetailPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="events/:eventId" element={<EventPage />} />
        <Route
          path="events/:eventId/notes/:noteId"
          element={<NoteDetailPage />}
        />
      </Route>
    </Routes>
  );
}

export default App;