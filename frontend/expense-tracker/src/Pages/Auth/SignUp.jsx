import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../Components/Layout/AuthLayout';
import Input from '../../Components/Layout/Inputs/Inputs';
import ProfilePhotoSelector from '../../Components/Layout/Inputs/ProfilePhotoSelector';
import { validateEmail } from '../../Utils/helper';
import axiosInstance from '../../Utils/axiosInstance';
import { API_PATHS } from '../../Utils/apiPaths';
import { useContext } from 'react';
import uploadImage from '../../Utils/uploadImage';
import { userContext } from '../../Context/userContext';
import toast from 'react-hot-toast';


const SignUp = () => {
  const [profilePic, setProfilePic] = useState(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const {updateUser} = useContext(userContext)
  const navigation=useNavigate();

  // handle signup form

  const handleSignUp = async (e) => {
    e.preventDefault();

    let profileImageUrl='';
    if(!fullName){
      setError("Please enter your name");
      return;
    }
    if(!validateEmail(email)){
      setError("Please enter a valid email");
      return;
    }
    if(!password){
      setError('Please enter the password');
      return;
    }
    setError("");
    
    // signup api call
    try{

      // upload image if present
      if(profilePic){
        const imgUploadRes = await uploadImage(profilePic);
        profileImageUrl = imgUploadRes.imageUrl || "";
      }
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        fullName,
        email,
        password,
        profileImageUrl
      });

      const {token, user} = response.data;

      if(token){
        localStorage.setItem("token", token);
        updateUser(user);
        navigation("/login");
      }
      toast.success("Registration successful! Please login to continue.");
    }catch(error){
      if(error.response && error.response.data.message){
        setError(error.response.data.message);
      }else{
        setError("Something went wrong. please try again.");
      }
    }
  };
  return (
    <AuthLayout>
      <div className='lg:w-[100%] h-auto md:h-full md:mt-0 flex flex-col justify-center'>
        <h3 className='text-xl font-semibold text-black'>Create an account</h3>
        <p className='text-xs text-slate-700 mt-[5px] mb-6'>Join us tody by entering your details below</p>
        <form onSubmit={handleSignUp}>
          <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <Input
              value={fullName}
              onChange={({ target }) => setFullName(target.value)}
              label='Full Name'
              placeholder="Full Name"
              type='text'
            />
            <Input
              value={email}
              onChange={({ target }) => setEmail(target.value)}
              label="Email address"
              placeholder="Enter your Email Address"
              type="text"
            />
            <div className='col-span-2'>
              <Input
                value={password}
                onChange={({ target }) => setPassword(target.value)}
                label="Password"
                placeholder="Enter your Password"
                type="password"
              />
            </div>
          </div>
          {error && <p className='text-red-500 text-xs pb-2.5 '>{error}</p>}
          <button type='submit' className='btn-primary'>Sign up</button>
          <p className='text-[13px] text-slate-800 mt-3'>
            Already have an account?{""}
            <Link className='font-medium text-primary underline' to="/login">Login</Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  )
}

export default SignUp