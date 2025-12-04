import Button from "../../Button/Button"
import Input from "../../Input/Input"
import styles from './LoginForm.module.scss'
import {useForm, type SubmitHandler} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import { LoginFormSchema } from "./LoginForm.types"
import { userLogin } from "../../../services/auth.services"
import { useNavigate } from "react-router"

const LoginForm = () => {
    const {register,handleSubmit,formState:{errors}} = useForm({
        resolver:zodResolver(LoginFormSchema)
    })
    const navigate =useNavigate()
    const handleSubmission :SubmitHandler<LoginFormSchema> = async (formData)=>{
        try{
            const data = await userLogin(formData)
            const role = localStorage.getItem('role')
            if(role==='customer'){
                navigate('/customer-home')
            }
            return data
        }
        catch(e){
            console.log(e)
        }
    }

    return (
        <form className={styles.LoginForm} onSubmit={handleSubmit(handleSubmission)}>
            <h3>Login Page</h3>
            <Input placeholder="Enter username here" {...register('userId')}/>
            <p className={styles.Error}>{errors.userId?.message}</p>
            <Input placeholder="Enter password here" {...register('password')} />
            <p className={styles.Error}>{errors.password?.message}</p>
            <Button btnStyle="primary" type="submit">Login</Button>
        </form>
    )
}
export default LoginForm