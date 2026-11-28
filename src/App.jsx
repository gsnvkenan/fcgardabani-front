import { useState } from 'react'
import Login from './pages/Login'
import PlayerHome from './pages/PlayerHome'
import RoleView from './pages/RoleView'
import TrainerDashboard from './pages/TrainerDashboard'

function App() {
  const [lang, setLang] = useState('az')
  const [currentUser, setCurrentUser] = useState(null)

  if (!currentUser) {
    return (
      <Login
        lang={lang}
        onLangChange={setLang}
        onLoginSuccess={(user) => setCurrentUser(user)}
      />
    )
  }

  if (currentUser.role === 'futbolcu' || currentUser.role === 'player') {
    return (
      <PlayerHome
        userId={currentUser.id}
        lang={lang}
        onLangChange={setLang}
        onLogout={() => setCurrentUser(null)}
      />
    )
  }

  if (currentUser.role === 'trainer') {
    return (
      <TrainerDashboard
        userId={currentUser.id}
        lang={lang}
        onLangChange={setLang}
        onLogout={() => setCurrentUser(null)}
      />
    )
  }

  return (
    <RoleView
      role={currentUser.role}
      lang={lang}
      onLangChange={setLang}
      onLogout={() => setCurrentUser(null)}
    />
  )
}

export default App
