import type { AccordionProps } from "./Accordion.types"
import Input from "../Input/Input"
import styles from './Accordion.module.scss'
import { useState } from "react"
import useOrderContext from "../../Context/useOrderContext"

const Accordion = ({id,medicines,name}:AccordionProps)=>{
    // const {orders,setMedicines} = useOrderContext()
    return (
        <div className={styles.Accordion}>
            <header className={styles.Heading}>
                <h3>{name}</h3>
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="20px" fill="#000000"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg>
            </header>
            <table className={styles.Table}>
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
                        return <tr key={medicine.id}>
                            <td>{medicine.id}</td>
                            <td>{medicine.name}</td>
                            <td>{medicine.price}</td>
                            <td><Input type="checkbox"/></td>
                        </tr>
                    })}
                </tbody>
            </table>
        </div>
    )
}
export default Accordion