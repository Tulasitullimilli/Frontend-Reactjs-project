import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import { Register } from './components/register'
import { Login } from './components/login'
import { LeaveRequestPage } from './components/leaverequestpage'
import { ViewOwnLeaves } from './components/ViewOwnLeaves'
import {  ManagerTable } from './components/manager'
import { HrLeavesPage } from './components/hrLeavespage'

function App() {
  return(
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/leaveRequest' element={<LeaveRequestPage/>}/>
      <Route path='/allLeaves' element={<ViewOwnLeaves/>}/>
      <Route path='/manager' element={<ManagerTable/>}/>
      <Route path='/hrLeaves' element={<HrLeavesPage/>}/>
    </Routes>
  )
}
    
export default App
