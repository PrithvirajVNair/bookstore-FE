import { serverURL } from "./serverURL";
import { commonAPI } from "./commonAPIs";

// post register

export const registerAPI = async(reqBody)=>{
    return await commonAPI("post",`${serverURL}/register`,reqBody)
}

// login

export const loginAPI = async(reqBody) =>{
    return await commonAPI("post",`${serverURL}/login`,reqBody)
}


// google login

export const googleLoginAPI = async(reqBody) =>{
    return await commonAPI("post",`${serverURL}/google-login`,reqBody)
}

// to get home books - home-books
export const getHomeBooksAPI = async() =>{
    return await commonAPI("get",`${serverURL}/home-books`)
}


// ------------------------------------------USER-------------------------------------------

export const addBookAPI = async(reqBody,reqHeader)=>{
    return await commonAPI("post",`${serverURL}/add-book`,reqBody,reqHeader)
}

// to get all books - all-books
export const getAllBooksAPI = async(searchKey,reqHeader) =>{
    return await commonAPI("get",`${serverURL}/all-books?search=${searchKey}`,"",reqHeader)
}

// to view a books - view-books
export const viewABooksAPI = async(id) =>{
    return await commonAPI("get",`${serverURL}/view-books/${id}`)
}

// api to update admin profile- /user-profile-update
export const userProfileUpdateAPI = async(reqBody,reqHeader) =>{
    // console.log(reqBody);
    
    return await commonAPI("put",`${serverURL}/user-profile-update`,reqBody,reqHeader)
}

// to get all user added books - user-add-books
export const getAllUserBooksAPI = async(reqHeader) =>{
    return await commonAPI("get",`${serverURL}/user-add-books`,"",reqHeader)
}

// to get all user brought books - user-brought-books
export const getAllUserBroughtBooksAPI = async(reqHeader) =>{
    return await commonAPI("get",`${serverURL}/user-brought-books`,"",reqHeader)
}

// to delete a user book - delete-user-books
export const deteteUserBooksAPI = async(id) =>{    
    return await commonAPI("delete",`${serverURL}/user-delete-books/${id}`)
}

// to make payment
export const makePaymentAPI = async(reqBody,reqHeader) =>{    
    return await commonAPI("put",`${serverURL}/make-payment`,reqBody,reqHeader)
}

// ------------------------------------------ADMIN-------------------------------------------

// to get all books admin - admin-all-books
export const getAllAdminBooksAPI = async(reqHeader) =>{
    return await commonAPI("get",`${serverURL}/admin-all-books`,"",reqHeader)
}

// approve books - /approve-books
export const approveBooksAPI = async(reqHeader,reqBody) =>{
    return await commonAPI("put",`${serverURL}/approve-books`,reqBody,reqHeader)
}

// to get all users - all-users
export const getAllUsersAPI = async(reqHeader) =>{
    return await commonAPI("get",`${serverURL}/all-users`,"",reqHeader)
}

// api to update admin profile- /admin-profile-update
export const adminProfileUpdateAPI = async(reqBody,reqHeader) =>{
    // console.log(reqBody);
    
    return await commonAPI("put",`${serverURL}/admin-profile-update`,reqBody,reqHeader)
}
