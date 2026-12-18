import { Route, Routes } from 'react-router-dom'
import Employer from './app/Employer'
import Home from './app/Home'
import Jobs from './app/Jobs'
import Lab from './app/Lab'
import Verify from './app/Verify'
import Wallet from './app/Wallet'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/u/:slug" element={<Wallet />} />
      <Route path="/verify" element={<Verify />} />
      <Route path="/lab/:sessionId" element={<Lab />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/employer/:jobId" element={<Employer />} />
    </Routes>
  )
}

export default App
