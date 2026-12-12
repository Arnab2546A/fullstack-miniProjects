import React from 'react'
import {userContext} from '../../context/UserProvider'
import {useContext} from 'react'
const Profile = () => {
  const {user,email} = useContext(userContext)
  return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-80 rounded-lg bg-white p-6 text-center shadow-lg">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white">
          {user?user?.charAt(0).toUpperCase():""}
        </div>

        <h2 className="text-xl font-bold text-gray-800">{user?user:""}</h2>
        <p className="mt-2 text-gray-500">{email?email:""}</p>
      </div>
    </div>
  )
}

export default Profile