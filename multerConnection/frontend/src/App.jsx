import React from 'react'
import {useForm} from 'react-hook-form'
import Registration from './pages/Registration'
const App = () => {

  const {handleSubmit,register,reset}=useForm();

  const onSubmit=(data)=>{
    console.log(data.profilePic[0])
    reset()
  }
  return (
    <div>
      <Registration handleSubmit={handleSubmit} register={register} onSubmit={onSubmit}/>
    </div>
  )
}

export default App