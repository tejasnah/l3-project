import {createBrowserRouter} from 'react-router'
import App from '../App'
import LoginPage from '../pages/LoginPage/LoginPage'
import CustomerHome from '../pages/CustomerHome/CustomerHome'
import type { ComponentType } from 'react'
import { authGuards, isLoggedIn } from './guards'
type Predicate = ()=>boolean

const authenticateUser = (Component:ComponentType<any>,guards:Predicate[],fallback:ComponentType<any>)=>{
    return guards.every(ele=>ele())?Component:fallback
}

export const router = createBrowserRouter([
    {
        path:'', Component:App ,children:[{
            index:true,
            Component:LoginPage
        }]
    },
    {
        path:'customer-home', Component:authenticateUser(CustomerHome,[()=>isLoggedIn(),()=>authGuards(['admin','customer'])],()=><p>No access</p>)
    }
])