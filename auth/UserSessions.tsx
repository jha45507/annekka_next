'use client';
import { addUser, deleteUser } from '@/context/userSlice';
import BackendURI from '@/utils/BackendURI';
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux';

const UserSessions = () => {
    const dispatch = useDispatch();
    
      useEffect(() => {

        const validate = async () => {
            const token = localStorage.getItem('web-token');

            if (!token) {
                return;
            };

            try {

                let data: any = await fetch(`${BackendURI}/authanticate/token`, {
                    method: "POST",
                    body: JSON.stringify({ token: token, userType: "siteUser" }),
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });

                data = await data.json();

                console.log(data)

                //if token is valid.
                if (data.success) {

                    //set the user to the global state
                    dispatch(addUser(data?.user))
                }
                else {
                    //Token is not valid . Redirect to Login Page and remove the invalid token from the  storage
                    localStorage.removeItem("web-token");
                    dispatch(deleteUser())  //Delete from the global context.

                }
            } catch (error) {
                console.log("Error validating token");
            }

        }

        validate();
    }, [])
  return (
    <></>
  )
}

export default UserSessions