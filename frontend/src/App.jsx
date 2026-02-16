import React from 'react'
import Navbar from './layout/Navbar'
import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom'
import AddUser from './users/AddUser'
import ViewUser from './users/ViewUser'
import EditUser from './users/EditUser'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddUser />} />
          <Route path='/view/:id' element={<ViewUser />} />
          <Route path='/edit/:id' element={<EditUser />} />
      </Routes>
    </div>
  )
}

export default App
