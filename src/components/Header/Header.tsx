import Button from "../Button/Button"
import styles from './Header.module.scss'
import type { HeaderProps } from "./Header.types"

const Header = ({toggleModal}:HeaderProps)=>{
    return (
        <div className={styles.Header}>
            <h3>Medico</h3>
            <Button btnStyle="primary" onClick={toggleModal}>Create Order</Button>
        </div>
    )
}
export default Header