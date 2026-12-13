import React from 'react'
import {userContext} from '../../context/UserProvider'
import {useContext,useEffect} from 'react'
import useAPI from '../../config/api.js'
import {useNavigate} from 'react-router'
const Profile = () => {
    const {user,email,loading,setLoading,setAccessToken,accessToken,setUser,setEmail} = useContext(userContext)
    const navigate=useNavigate()
    const api=useAPI();
  useEffect(() => {
    if(accessToken){
      return
    }
  const refreshTokenAPI=async ()=>{
    setLoading(true)
    try{
        const response=await api.post('/auth/refresh');
        setAccessToken(response.data.accessToken);
    }
    catch(err){
      setAccessToken(null);
      setUser(null);
      setEmail(null);
      navigate('/register');
      setLoading(false);
    }
  }
  refreshTokenAPI()

  
}, [])
useEffect(() => {
  if(!accessToken) return;
const verifyAccessTokenAPI=async ()=>{
    setLoading(true)
    try{
    const response=await api.get('/auth/me')
    console.log(response)
    setUser(response.data.user.name)
    setEmail(response.data.user.email)
}
catch(err){
  setAccessToken(null);
  setUser(null);
  setEmail(null);
  navigate('/register');
}
finally {
setLoading(false);
}
    }
    
verifyAccessTokenAPI()

}, [accessToken])

  if(loading){
        return <h1>loading...</h1>
    }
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