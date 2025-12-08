import { useState, type PropsWithChildren } from "react";
import type { Supplier } from "../components/Accordion/Accordion.types";
import { MedicineContext } from "./orderContext";

export const MedicineContextProvider = ({children}:PropsWithChildren) => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);

  function checkSuppliers(newSupplier: Supplier) {
    const medicine = newSupplier.medicines[0];
    const suppliersCopy = suppliers.map(supplier => ({ ...supplier, medicines: supplier.medicines ? [...supplier.medicines] : [] }));

    const index = suppliersCopy.findIndex(supplier => supplier.id === newSupplier.id);

    if (index === -1) {
      suppliersCopy.push({ id: newSupplier.id, name: newSupplier.name, medicines: [medicine] });
      setSuppliers(suppliersCopy);
      return;
    }

    const medicines = suppliersCopy[index].medicines || [];
    const medicineIndex = medicines.findIndex(medicine => medicine.id === medicine.id);

    if (medicineIndex === -1) {
      medicines.push(medicine);
      suppliersCopy[index].medicines = medicines;
      setSuppliers(suppliersCopy);
      return;
    }
    medicines.splice(medicineIndex, 1);

    suppliersCopy[index].medicines = medicines;
    setSuppliers(suppliersCopy);
  }

  return (
    <MedicineContext.Provider value={{orders:suppliers,setMedicines:checkSuppliers}}>
      {children}
    </MedicineContext.Provider>
  )
};
