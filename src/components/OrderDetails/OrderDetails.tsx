import { useState } from "react"
import Input from "../Input/Input"
import Button from "../Button/Button"
import styles from './OrderDetails.module.scss'
import type { OrderDetailsProps } from "./OrderDetails.types"
import useOrderContext from "../../Context/useOrderContext"

const OrderDetails = ({toggleModal}:OrderDetailsProps) => {
    const [displayBill, setDisplayBill] = useState(true)
    const [medicineCount,setMedicineCount] = useState(0)
    const [amount,setAmount] = useState(0)
    const [suppliers,setSuppliers] = useState<string[]>([])

    const {orders} = useOrderContext()

    orders?.map(order=>{
       const totalMedicines = order.medicines.length
       setMedicineCount(prev=>prev+totalMedicines)
       suppliers.push(order.name)
       setSuppliers(suppliers)
    })

    return (
        <div className={styles.OrderDetails}>
            <div className={styles.Options}>
                <span onClick={()=>setDisplayBill(true)}>Bill</span>
                <span onClick={()=>setDisplayBill(false)}>Upload</span>
                <span onClick={toggleModal}>X</span>
            </div>
            {
                displayBill &&
                <div className={styles.Bill}>
                    <span>No of selected medicines : {medicineCount}</span>
                    <span>Suppliers : {suppliers.map(name=><span>{name}</span>)}</span>
                    <span>Total Amount:650</span>
                </div>
            }
            { 
                !displayBill && <div className={styles.UploadPrescription}>
                    <Input type="file"/>
                    <Button btnStyle="secondary" onClick={toggleModal}>Submit</Button>
                </div>
            }
        </div>
    )
}
export default OrderDetails