import React from 'react'
import router from './app.routes'
import {RouterProvider} from 'react-router'
import UserProvider from '../context/UserProvider'
import './App.css'
const App = () => {
  return (
    <div>
      <UserProvider>
        <RouterProvider router={router}/>
      </UserProvider>
    </div>
  )
}

export default App