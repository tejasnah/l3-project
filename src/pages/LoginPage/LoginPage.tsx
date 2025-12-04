import LoginForm from '../../components/Forms/LoginForm/LoginForm'
import styles from './LoginPage.module.scss'

const LoginPage = ()=>{
    return (
        <div className={styles.LoginPage}>
            <LoginForm/>
        </div>
    )
}
export default LoginPage