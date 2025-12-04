import OrderDetails from '../OrderDetails/OrderDetails'
import styles from './Modal.module.scss'
import type { ModalProps } from './Modal.types'

const Modal = ({toggleModal}:ModalProps)=>{
    return (
        <div className={styles.Modal}>
            <OrderDetails toggleModal={toggleModal}/>
        </div>
    )
}
export default Modal