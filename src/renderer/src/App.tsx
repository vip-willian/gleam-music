import { Splash } from './components/layout/Splash'

export default function App() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-gleam-bg text-gleam-text">
      <Splash />
      <div className="flex h-full items-center justify-center text-gleam-muted">拾光 · Gleam Shell</div>
    </div>
  )
}
