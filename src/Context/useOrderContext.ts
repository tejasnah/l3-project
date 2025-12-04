import { useContext } from "react"
import { MedicineContext } from "./orderContext"

const useOrderContext = ()=>{
    const order = useContext(MedicineContext)
    if(!order){
        throw("Context null")
    }
    return order
}
export default useOrderContext