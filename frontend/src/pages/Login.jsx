import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import { loginRoute } from '../utils/APIRoutes';

const Login = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState({ Username: '', password: '' });

  const toastOption = {
    position: 'top-right',
    pauseOnHover: true,
    theme: 'dark',
  };

  useEffect(() => {
    if (localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)) {
      navigate('/');
    }
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (handleValidation()) {
      const { Username, password } = values;
      const { data } = await axios.post(loginRoute, {
        Username,
        password,
      });
      if (data.status === false) {
        toast.error(data.msg, toastOption);
      }
      if (data.status === true) {
        localStorage.setItem(
          process.env.REACT_APP_LOCALHOST_KEY,
          JSON.stringify(data.user)
        );
        navigate('/');
      }
    }
  };

  const handleValidation = () => {
    const { Username, password } = values;
    if (password === '' || Username === '') {
      toast.error('Username and password are required', toastOption);
      return false;
    }
    return true;
  };

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  return (
    <>
      <FormContainer>
        <form onSubmit={handleSubmit}>
          <h1>SNAP-TEXT <br /> <br /> Login</h1>
          <input
            type='text'
            placeholder='Username'
            name='Username'
            onChange={handleChange}
          />
          <input
            type='password'
            placeholder='Password'
            name='password'
            onChange={handleChange}
          />
          <button type='submit'>Login</button>
          <span>
            Don't have an Account?
            <Link to='/register'> Register</Link>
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
    padding: 2.5rem;
    border-radius: 10px;
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.5);
  }

  h1 {
    text-align: center;
    color: #c4d8caff;
    text-transform: uppercase;
  }

  input {
    background-color: #2b2b2b;
    padding: 1rem;
    border: 1px solid #444;
    border-radius: 5px;
    color: white;
    font-size: 1rem;
    &:focus {
      border-color: #1ab64d;
      outline: none;
    }
  }

  button {
    background-color: #1ab64d;
    color: white;
    padding: 1rem;
    border: none;
    font-weight: bold;
    cursor: pointer;
    border-radius: 5px;
    font-size: 1rem;
    text-transform: uppercase;
    transition: 0.3s;
    &:hover {
      background-color: #0f9d58;
    }
  }

  span {
    text-align: center;
    a {
      color: #4e9eff;
      text-decoration: none;
    }
  }
`;

export default Login;
