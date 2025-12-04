import type { LoginFormSchema } from "../components/Forms/LoginForm/LoginForm.types";
import axiosInstance from "./axios.instance";

export const userLogin = async (formData:LoginFormSchema)=>{
    try{
    const {data} = await axiosInstance.post('https://script.google.com/macros/s/AKfycbxY8JJnMUi3fAas3te3WB2k7kJ0ja7yTBxkTRCu9IvAnt3fF264-5vFE7SVUR0ien83jQ/exec?action=login',formData)
    localStorage.setItem('role',data.viewAccess)
    console.log(data)
    return data
    }
    catch(e){
        throw e
    }
}

