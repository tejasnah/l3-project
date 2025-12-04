import type { ButtonProps } from "./Button.types"
import styles from './Button.module.scss'

const Button = ({children,btnStyle,...props}:ButtonProps)=>{
    const classList = [styles.Button]
    if(btnStyle==='primary'){
        classList.push(styles.Primary)
    }
    else if(btnStyle==='secondary'){
        classList.push(styles.Secondary)
    }

    return <button className={classList.join(' ')} {...props}>{children}</button>
}
export default Button