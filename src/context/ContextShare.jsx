import React, { createContext, useState } from 'react'
import { Children } from 'react'


export const searchKeyContext = createContext("")
export const adminProfileUpdateContext = createContext("")
export const userProfileUpdateContext = createContext("")

const ContextShare = ({children}) => {

    const [searchKey,setSearchKey] = useState("")
    const [adminProfileStatus,setAdminProfileStatus] = useState({})
    const [userProfileStatus,setUserProfileStatus] = useState({})

  return (
    <userProfileUpdateContext.Provider value={{setUserProfileStatus,userProfileStatus}}>
      <adminProfileUpdateContext.Provider value={{setAdminProfileStatus,adminProfileStatus}}>
        <searchKeyContext.Provider value={{setSearchKey,searchKey}}>
            {
                children
            }
        </searchKeyContext.Provider>
      </adminProfileUpdateContext.Provider>
    </userProfileUpdateContext.Provider>
  )
}

export default ContextShare