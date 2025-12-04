import { useState, type PropsWithChildren } from "react";
import type { Supplier } from "../components/Accordion/Accordion.types";
import { MedicineContext } from "./orderContext";

export const MedicineContextProvider = ({children}:PropsWithChildren) => {
  const [suppliers, setSuppliers] = useState<Supplier[]>();

  function checkSuppliers(newSupplier: Supplier) {
    if (suppliers) {
      const index = suppliers.findIndex((supplier) => {
        supplier.id === newSupplier.id;
      });
      if (index === -1) {
        suppliers.push(newSupplier);
        setSuppliers(suppliers);
      } else {
        const medicines = suppliers[index].medicines;
        const medicineIndex = medicines.findIndex(medicine=>{
            medicine.id===newSupplier.medicines[0].id
        })
        if(medicineIndex===-1){
            medicines.push(newSupplier.medicines[0])
            suppliers[index].medicines = medicines
            setSuppliers(suppliers)
        }
        else{
            medicines.splice(medicineIndex,1)
            suppliers[index].medicines = medicines
            setSuppliers(suppliers)
        }
      }
    }
  }
  return (
    <MedicineContext.Provider value={{orders:suppliers,setMedicines:checkSuppliers}}>
      {children}
    </MedicineContext.Provider>
  )
};
