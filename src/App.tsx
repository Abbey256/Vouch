import { Route, Routes } from 'react-router-dom'
import Employer from './app/Employer'
import Home from './app/Home'
import Jobs from './app/Jobs'
import Lab from './app/Lab'
import Privacy from './app/Privacy'
import Start from './app/Start'
import StartEmployer from './app/StartEmployer'
import StartPerson from './app/StartPerson'
import SharedVouch from './app/SharedVouch'
import Verify from './app/Verify'
import Wallet from './app/Wallet'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/u/:slug" element={<Wallet />} />
      <Route path="/v/:slug" element={<SharedVouch />} />
      <Route path="/verify" element={<Verify />} />
      <Route path="/lab/:sessionId" element={<Lab />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/employer/start" element={<StartEmployer />} />
      <Route path="/employer/:jobId" element={<Employer />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/start" element={<Start />} />
      <Route path="/start/person" element={<StartPerson />} />
      <Route path="/start/employer" element={<StartEmployer />} />
    </Routes>
  )
}

export default App
