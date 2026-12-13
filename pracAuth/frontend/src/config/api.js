import axios from 'axios'
import {userContext} from '../context/UserProvider'
import {useContext,useEffect} from 'react'
const api=axios.create({
    baseURL:'http://localhost:5173/api',
    withCredentials:true,
})


const useAPI=()=>{
    const {accessToken} = useContext(userContext)
    useEffect(() => {
        const interceptorId = api.interceptors.request.use(
            (config) => {
                if (accessToken) {
                    config.headers.Authorization = `Bearer ${accessToken}`;
                }

                return config;
            },
            (error) => Promise.reject(error)
        );
        return () => {
            api.interceptors.request.eject(interceptorId);
        };
    }, [accessToken]);

return api;
}

export default useAPI;