
import {useForm} from 'react-hook-form'
import Registration from './pages/Registration'
import axios from 'axios'
const App = () => {

  const {handleSubmit,register,reset}=useForm();

  const postData=async (data)=>{
    try{
      await axios.post('http://localhost:3000/user/create',data)
    }
    catch(err){
      console.log(err)
    }
  }
  const onSubmit=(data)=>{
    const formData=new FormData();
    formData.append("name",data.name);
    formData.append("email",data.email);
    for(let file of data.profilePic){
      formData.append("profile_pics",file)
    }
    postData(formData)
    reset()
  }
  return (
    <div>
      <Registration handleSubmit={handleSubmit} register={register} onSubmit={onSubmit}/>
    </div>
  )
}

export default App