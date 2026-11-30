import React from 'react'

const Registration = ({handleSubmit,register,onSubmit}) => {
  return (
   <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-gray-900 p-8 rounded-2xl shadow-xl space-y-5"
      >

        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Create Account
        </h2>

        {/* Name */}
        <div>
          <label className="block text-gray-300 mb-2">
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
            {...register("name")}
            required
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-purple-500"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-300 mb-2">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            {...register("email")}
            required
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-purple-500"
          />
        </div>

        {/* Profile Picture */}
        <div>
          <label className="block text-gray-300 mb-2">
            Profile Picture
          </label>

          <input
            type="file"
            accept="image/*"
            {...register("profilePic")}
            required
            className="w-full p-3 rounded-lg bg-gray-800 text-gray-300 border border-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-purple-600 file:text-white hover:file:bg-purple-700"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition duration-200"
        >
          Register
        </button>

      </form>

    </div>
  )
}

export default Registration