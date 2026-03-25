import { useState } from 'react'
import { Login } from './components/Login'
import { FlowEditor } from './components/Flow/FlowEditor'
import './index.css'

function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'))

  const handleLogin = (newToken: string) => {
    localStorage.setItem('token', newToken)
    setToken(newToken)
  }

  if (!token) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
        <header style={{ height: '50px', background: '#18181b', borderBottom: '1px solid #27272a', display: 'flex', alignItems: 'center', padding: '0 20px', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 700, color: '#3b82f6' }}>NOCODE PLATFORM</span>
            <button 
                onClick={() => { localStorage.removeItem('token'); setToken(null); }}
                style={{ background: 'transparent', border: '1px solid #3f3f46', color: 'white', padding: '4px 12px', borderRadius: '4px', cursor: 'pointer' }}
            >
                Logout
            </button>
        </header>
        <main style={{ flex: 1 }}>
            <FlowEditor />
        </main>
    </div>
  )
}

export default App
