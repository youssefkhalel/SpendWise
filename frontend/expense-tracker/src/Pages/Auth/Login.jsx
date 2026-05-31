import React, { useState } from 'react'
import AuthLayout from './../../Components/Layout/AuthLayout';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../Components/Layout/Inputs/Inputs';
import { validateEmail } from './../../Utils/helper';
import { userContext } from './../../Context/userContext';
import { API_PATHS } from '../../Utils/apiPaths';
import axiosInstance from './../../Utils/axiosInstance';
import toast from 'react-hot-toast';


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  // handle login form submit

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please Enter Email address.");
      return;
    }
    if (!password) {
      setError("Please enter password");
      return;
    }

    setError("");

    // Login api call
    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password,
      });
      const { token, user } = response.data;

      if (token) {
        localStorage.setItem('token', token);
        navigate("/dashboard");
      }
      toast.success("Login successful!");
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
        toast.error(error.response.data.message);
      } else {
        setError("Something went wrong. please try again.");
        toast.error("Login Failed!");
      }
    }
  }
  return (
    <AuthLayout>
      <div className='lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center'>
        <h3 className='text-xl font-semibold text-black'>Welcome back</h3>
        <p className='text-xs text-slate-700 mt-[5px] mb-6'>Please enter your details to login</p>

        <form onSubmit={handleLogin}>
          <Input
            value={email}
            onChange={({ target }) => setEmail(target.value)}
            label="Email address"
            placeholder="Email"
            type="text"
          />

          <Input
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            label="Password"
            placeholder="Enter your Password"
            type="password"
          />
          {error && <p className='text-red-500 text-xs pb-2.5 '>{error}</p>}
          <button type='submit' className='btn-primary'>Login</button>
          <p className='text-[13px] text-slate-800 mt-3'>
            Don't have an account?{""}
            <Link className='font-medium text-primary underline' to="/signup">SignUp</Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  )
}

export default Login