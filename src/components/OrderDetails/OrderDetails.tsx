import { useState } from "react"
import Button from "../Button/Button"
import styles from './OrderDetails.module.scss'
import type { OrderDetailsProps } from "./OrderDetails.types"
import useOrderContext from "../../Context/useOrderContext"

const OrderDetails = ({toggleModal}:OrderDetailsProps) => {
     const [displayBill, setDisplayBill] = useState(true)

     const {orders} = useOrderContext()
    const medicineCount = orders?.reduce((acc, order) => acc + (order.medicines?.length || 0),0)
    const suppliers = orders?.map(order => order.name)
    const totalAmount = orders?.reduce((sum, order) => {
        const orderTotal = order.medicines?.reduce((supplier, medicine) => supplier + (medicine.price || 0), 0) 
        return sum + orderTotal
    }, 0)

    return (
        <div className={styles.OrderDetails}>
            <div className={styles.Header}>
                <h2>Order Summary</h2>
                <button className={styles.CloseBtn} onClick={toggleModal}>×</button>
            </div>

            <div className={styles.Tabs}>
                <button 
                    className={`${styles.Tab} ${displayBill ? styles.active : ''}`}
                    onClick={() => setDisplayBill(true)}
                >
                    Bill
                </button>
                <button 
                    className={`${styles.Tab} ${!displayBill ? styles.active : ''}`}
                    onClick={() => setDisplayBill(false)}
                >
                    Upload
                </button>
            </div>

            <div className={styles.Content}>
                {displayBill && (
                    <div className={styles.Bill}>
                        <div className={styles.Row}>
                            <span className={styles.Label}>Selected Medicines</span>
                            <span className={styles.Value}>{medicineCount}</span>
                        </div>
                        
                        <div className={styles.Row}>
                            <span className={styles.Label}>Suppliers</span>
                            <div className={styles.SuppliersList}>
                                {suppliers?.map((name, idx) => (
                                    <span key={idx} className={styles.Supplier}>{name}</span>
                                ))}
                            </div>
                        </div>

                        <div className={styles.TotalRow}>
                            <span className={styles.Label}>Total Amount</span>
                            <span className={styles.Value}>₹ {totalAmount?.toFixed(2)}</span>
                        </div>
                    </div>
                )}

                {!displayBill && (
                    <div className={styles.UploadPrescription}>
                        <div className={styles.UploadArea}>
                            <label>
                                <div className={styles.Icon}>📄</div>
                                <span className={styles.Text}>Upload Prescription</span>
                                <span className={styles.SubText}>Click to select or drag and drop</span>
                                <input type="file" />
                            </label>
                        </div>
                    </div>
                )}
            </div>

            <div className={styles.Actions}>
                <Button btnStyle="secondary" onClick={toggleModal}>Cancel</Button>
                <Button btnStyle="primary" onClick={toggleModal}>Confirm</Button>
            </div>
        </div>
    )
}
export default OrderDetails