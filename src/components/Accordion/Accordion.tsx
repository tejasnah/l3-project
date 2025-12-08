import type { AccordionProps } from "./Accordion.types"
import Input from "../Input/Input"
import styles from './Accordion.module.scss'
import { useState } from "react"
import useOrderContext from "../../Context/useOrderContext"

const Accordion = ({id,medicines,name}:AccordionProps)=>{
    const { setMedicines, orders } = useOrderContext()
    const [open, setOpen] = useState(false)

    function handleCheckbox(medicine: any) {
        setMedicines({ id, name, medicines: [medicine] })
    }

    function toggle() {
        setOpen(prev => !prev)
    }

    return (
        <div className={`${styles.Accordion} ${open ? styles.open : ''}`}>
            <header className={styles.Heading} onClick={toggle} role="button" aria-expanded={open} tabIndex={0}>
                <h3>{name}</h3>
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="20px" fill="#000000"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg>
            </header>
            <table className={styles.Table} aria-hidden={!open}>
                <thead>
                        <tr>
                            <td>id</td>
                            <td>medicine</td>
                            <td>amount</td>
                            <td>Buy</td>
                        </tr>
                </thead>
                <tbody>
                    {medicines.map(medicine=>{
                        const isChecked = !!orders?.some(supplier => supplier.id === id && supplier.medicines.some(m => m.id === medicine.id))
                        return <tr key={medicine.id}>
                            <td>{medicine.id}</td>
                            <td>{medicine.name}</td>
                            <td>{medicine.price}</td>
                            <td><Input type="checkbox" checked={isChecked} onChange={() => handleCheckbox(medicine)} /></td>
                        </tr>
                    })}
                </tbody>
            </table>
        </div>
    )
}
export default Accordion