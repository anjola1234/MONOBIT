import { useState } from 'react'
import Landing from './pages/Landing'
import Tester from './pages/Tester'

function App() {
  const [view, setView] = useState('landing')

  return (
    <div className="min-h-screen bg-ink">
      {view === 'landing' ? (
        <Landing onEnter={() => setView('tester')} />
      ) : (
        <Tester onBack={() => setView('landing')} />
      )}
    </div>
  )
}

export default App