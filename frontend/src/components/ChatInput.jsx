import React from 'react'
import styled from "styled-components"
import { useState } from 'react';

export default function ChatInput({handleSendMsg}) {
const [msg,setMsg]=useState("");



const sendChat = (event)=>{
    event.preventDefault();
    if(msg.length>0){
        handleSendMsg(msg);
        setMsg('');
    }
}
  return (
    <>
    <Container>
        <div className="button-container">
           
            
        </div>
        <form action="" className="input-container" onSubmit={(e)=>sendChat(e)}>

        <input type='text' 
        placeholder='Type Your message here...'
        value={msg} 
        onChange={(e)=>{
        setMsg(e.target.value)
        }}/> 

        <button type='submit'>
        Send
        </button>   
        </form>
    </Container>
    </>
  )
}

const Container = styled.div`
  display: grid;
  align-items: center;
  grid-template-columns: 5% 95%;
  // padding: 0 2rem;
  @media screen and (min-width: 720px) and (max-width: 1080px) {
    padding: 0 1rem;
    gap: 1rem;
  }
  .button-container {
    display: flex;
    align-items: center;
    color: white;
    gap: 1rem;
  }
  .input-container {
    height:50px;
    width: 100%;
    border-radius: 1rem;
    display: flex;
    align-items: center;
    gap: 2rem;
    background-color: #ffffff34;
    input {
      width: 90%;
      height: 60%;
      background-color: transparent;
      color: white;
      border: none;
      padding-left: 1rem;
      font-size: 1.2rem;

      &::selection {
        background-color: #9a86f3;
      }
      &:focus {
        outline: none;
      }
    }
    button {
      height:48px;
      // width:1rem;
      color:white;
      font-size:1rem;
      padding: 0.3rem 2rem;
      border-radius: 1rem;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: #1ab64d;

      border: none;
      @media screen and (min-width: 720px) and (max-width: 1080px) {
        padding: 0.3rem 1rem;
        svg {
          font-size: 1rem;
        }
      }
      svg {
        font-size: 2rem;
        color: white;
      }
    }
  }
`;