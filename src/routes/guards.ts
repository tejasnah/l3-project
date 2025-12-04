import { includes } from "zod"

export const isLoggedIn = ()=>{
    const role = localStorage.getItem('role')
    if(role){
        return true
    }
    return false
}

export const authGuards = (roles:string[])=>{
    const role = localStorage.getItem('role')
    if(role){
        if(role.includes(role)){
            return true
        }
    }
    return false
}