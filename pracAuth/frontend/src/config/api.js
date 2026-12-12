import axios from 'axios'
import {userContext} from '../context/UserProvider'
import {useContext} from 'react'

const api=axios.create({
    baseURL:'http://localhost:5173/api',
    withCredentials:true,
})


const useAPI=()=>{
    const {accessToken} = useContext(userContext)
 api.interceptors.request.use(
    (config)=>{
        if(accessToken){
            config.headers.Authorization=`Bearer ${accessToken}`
        }
        return config
    },
    (error)=>{
        throw error
    }
)
return api;
}

export default useAPI;