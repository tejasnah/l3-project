import type { InputProps } from "./Input.types"
import styles from './Input.module.scss'

const Input = ({...props}:InputProps)=>{
    return <input {...props} className={styles.Input}/>
    
}
export default Input