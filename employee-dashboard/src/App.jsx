import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Profile from './pages/Profile'
import Salary from './pages/Salary'
import Loans from './pages/Loans'
import Timesheet from './pages/Timesheet'
import LeaveCalendar from './pages/LeaveCalendar'
import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/profile" replace />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/salary" element={<Salary />} />
        <Route path="/loans" element={<Loans />} />
        <Route path="/timesheet" element={<Timesheet />} />
        <Route path="/leave" element={<LeaveCalendar />} />
        <Route path="*" element={<Navigate to="/profile" replace />} />
      </Route>
    </Routes>
  )
}

export default App
