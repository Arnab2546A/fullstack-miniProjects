import React from 'react'
import {useForm} from 'react-hook-form'
import useAPI from '../../config/api.js'
import {userContext} from '../../context/UserProvider'
import {useContext} from 'react'
import {useNavigate} from 'react-router'
const Register = () => {
    const navigate=useNavigate()
    const {setAccessToken,setUser,setEmail,loading}=useContext(userContext)
    if(loading){
        return <h1>loading...</h1>
    }
    const api=useAPI();
    const {
        register,
        handleSubmit,
        reset,
        formState:{errors}
    }=useForm();
    const onSubmit=async (data)=>{
        console.log(data)
        try{
            const response=await api.post('/auth/register',data)
            console.log(response.data)
            setAccessToken(response.data.accessToken);
            setUser(response.data.user.name)
            setEmail(response.data.user.email)
            navigate('/profile')
        }
        catch(err){
            console.log(err)
        }
        reset()
    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white p-8 rounded-xl shadow-lg w-96 space-y-5"
            >
                <h1 className="text-2xl font-bold text-center">
                    Registration Form
                </h1>

                {/* Name */}
                <div>
                    <label>Name</label>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        {...register("name", {
                            required: "Name is required"
                        })}
                        className="w-full border p-2 rounded mt-1"
                    />

                    {errors.name && (
                        <p className="text-red-500 text-sm">
                            {errors.name.message}
                        </p>
                    )}
                </div>

                {/* Email */}
                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        {...register("email", {
                            required: "Email is required",
                        })}
                        className="w-full border p-2 rounded mt-1"
                    />

                    {errors.email && (
                        <p className="text-red-500 text-sm">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                {/* Password */}
                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        {...register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 6 characters"
                            }
                        })}
                        className="w-full border p-2 rounded mt-1"
                    />

                    {errors.password && (
                        <p className="text-red-500 text-sm">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                    Register
                </button>
            </form>
        </div>
  )
}

export default Register