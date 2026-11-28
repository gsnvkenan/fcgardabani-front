import { useState } from 'react'
import Login from './pages/Login'
import PlayerHome from './pages/PlayerHome'
import RoleView from './pages/RoleView'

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

  if (currentUser.role === 'futbolcu') {
    return (
      <PlayerHome
        lang={lang}
        onLogout={() => setCurrentUser(null)}
      />
    )
  }

  return (
    <RoleView
      role={currentUser.role}
      lang={lang}
      onLogout={() => setCurrentUser(null)}
    />
  )
}

export default App
