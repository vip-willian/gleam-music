import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { LibraryPage } from './pages/Library'
import { SearchPage } from './pages/Search'
import { PlaylistsPage } from './pages/Playlists'
import { DailyPage } from './pages/Daily'
import { SettingsPage } from './pages/Settings'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<LibraryPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="playlists" element={<PlaylistsPage />} />
          <Route path="daily" element={<DailyPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
