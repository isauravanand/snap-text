import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import { registerRoute } from '../utils/APIRoutes';

const Register = () => {
  const navigate = useNavigate();
  const toastOption = {
    position: 'top-right',
    pauseOnHover: true,
    theme: 'dark',
  };

  const [values, setValues] = useState({
    Username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  useEffect(() => {
    if (localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)) {
      navigate('/');
    }
  }, []);

  const handleValidation = () => {
    const { Username, email, password, confirmPassword } = values;
    if (password !== confirmPassword) {
      toast.error('Password and Confirm password should be the same', toastOption);
      return false;
    } else if (Username.length < 3) {
      toast.error('Username should be greater than 3 characters', toastOption);
      return false;
    } else if (password.length < 8) {
      toast.error('Password should be at least 8 characters long', toastOption);
      return false;
    } else if (email === '') {
      toast.error('Email is required', toastOption);
      return false;
    }
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (handleValidation()) {
      const { Username, email, password } = values;
      const { data } = await axios.post(registerRoute, {
        Username,
        email,
        password,
      });
      if (data.status === false) {
        toast.error(data.msg, toastOption);
      }
      if (data.status === true) {
        localStorage.setItem(process.env.REACT_APP_LOCALHOST_KEY, JSON.stringify(data.user));
        navigate('/');
      }
    }
  };

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  return (
    <>
      <FormContainer>
        <form onSubmit={handleSubmit}>
          <h1> SNAP-TEXT <br />
             <br />REGISTER</h1>

          <input type='text' placeholder='Username' name='Username' onChange={handleChange} />
          <input type='email' placeholder='Email' name='email' onChange={handleChange} />
          <input type='password' placeholder='Password' name='password' onChange={handleChange} />
          <input type='password' placeholder='Confirm Password' name='confirmPassword' onChange={handleChange} />

          <button type='submit'>Sign Up</button>

          <span>
            Already have an account? <Link to='/login'>Login</Link>
          </span>
        </form>
      </FormContainer>
      <ToastContainer />
    </>
  );
};

const FormContainer = styled.div`
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #121212;
  color: white;

  form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    background-color: #1e1e1e;
    padding: 3rem;
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(255, 255, 255, 0.1);

    h1 {
      text-align: center;
      color: #c4d8caff;
    }

    input {
      background-color: #2a2a2a;
      padding: 1rem;
      border: none;
      border-radius: 5px;
      color: white;
      font-size: 1rem;
      &:focus {
        outline: none;
        border: 1px solid #1ab64d;
      }
    }

    button {
      background-color: #1ab64d;
      color: white;
      padding: 1rem;
      border: none;
      border-radius: 5px;
      font-size: 1rem;
      cursor: pointer;
      transition: 0.3s;

      &:hover {
        background-color: #0f8a3c;
      }
    }

    span {
      text-align: center;
      a {
        color: #4e0eff;
        text-decoration: none;
      }
    }
  }
`;

export default Register;