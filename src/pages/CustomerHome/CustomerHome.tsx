import { useState } from "react"
import Accordion from "../../components/Accordion/Accordion"
import Header from "../../components/Header/Header"
import Input from "../../components/Input/Input"
import { projectData } from "../../data"
import styles from './CustomerHome.module.scss'
import Modal from "../../components/Modal/Modal"

const CustomerHome = ()=>{
    const [displayModal,setDisplayModal] = useState(false)

    function toggleDisplayModal () {
        setDisplayModal((prev)=>prev===true?false:true)
    }

    return (
        <div className={styles.CustomerHome}>
        {displayModal && <Modal toggleModal={toggleDisplayModal}/>}
        <Header toggleModal={toggleDisplayModal}/>
        <div className={styles.Content}>
            <label className={styles.SelectAll}><Input type="checkbox"/> Select All</label>
            <div className={styles.AccordionList}>
                {projectData.map(supplier=>{
                    return <Accordion key={supplier.id} {...supplier}/>
                })}
            </div>
        </div>
        </div>
    )
}
export default CustomerHome