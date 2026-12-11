import {createBrowserRouter} from 'react-router'
import Register from '../module/pages/Register'
import Profile from '../module/pages/Profile'

const router=createBrowserRouter([
    {
        path:'/register',
        element: <Register/>
    },{
        path:'/profile',
        element: <Profile/>
    }
])

export default router;