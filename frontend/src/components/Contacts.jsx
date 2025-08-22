import React, { useEffect, useState } from 'react'
import styled from 'styled-components'

export default function Contacts({ contacts, currentUser, changeChat }) {
  const [currentUserName, setCurrentUserName] = useState(undefined);
  const [currentUserImage, setCurrentUserImage] = useState(undefined);
  const [currentSelected, setCurrentSelected] = useState(undefined);

  useEffect(() => {
    const takeTime = async () => {
      if (currentUser) {
        setCurrentUserImage(currentUser.avatarImage);
        setCurrentUserName(currentUser.Username);
      }
    }
    takeTime();
  }, [currentUser])

  const changeCurrentChat = (index, contact) => {
    setCurrentSelected(index);
    changeChat(contact);
  }
  
  return (
    <>
      {currentUserImage && currentUserImage && (
        <Container>
          <div className="contacts">
            {
              contacts.map((contact, index) => {
                return (
                  <div className={`contact ${index === currentSelected ? "selected" : ""}`} key={index} onClick={() => {
                    changeCurrentChat(index, contact)
                  }}>
                    <div className="avatar">
                      <img
                        src={contact.avatarImage}
                        alt="avatar"
                      />
                    </div>
                    <div className="username">
                      <h3>{contact.Username}</h3>
                    </div>
                  </div>
                )
              })
            }
          </div>
          <div className="current-user">
            <div className="avatar">
              <img
                src={currentUserImage}
                alt="avatar"
              />
            </div>
            <div className="username">
              <h2>{currentUserName}</h2>
            </div>
          </div>
        </Container>
      )}
    </>
  )
}

const Container = styled.div`
  display: grid;
  grid-template-rows: 85% 15%;
  overflow: hidden;
  
  .contacts {
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow: auto;
    gap: 0.8rem;
    &::-webkit-scrollbar {
      width: 0.2rem;
      &-thumb {
        background-color: #686D76;
        width: 0.1rem;
        border-radius: 1rem;
      }
    }
    .contact {
      margin-right:2rem;
      background-color: #373A40;
      min-height: 5rem;
      cursor: pointer;
      width: 90%;
      border-radius: 10px;
      padding: 0.4rem;
      display: flex;
      gap: 1rem;
      align-items: center;
      transition: 0.5s ease-in-out;
      .avatar {
        img {
          height: 3rem;
        }
      }
      .username {
        h3 {
          color: white;
          font-size:1.25rem;
        }
      }
    }
    .selected {
      background-color: #686D76;
    }
  }

  .current-user {
    background-color: #686D76;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 2rem;
    border-radius:10px;
    margin-right:1rem;
    .avatar {
      img {
        height: 4rem;
        max-inline-size: 100%;
      }
    }
    .username {
      h2 {
        color: white;
      }
    }
    @media screen and (min-width: 720px) and (max-width: 1080px) {
      gap: 0.5rem;
      .username {
        h2 {
          font-size: 1rem;
        }
      }
    }
  }
`;
