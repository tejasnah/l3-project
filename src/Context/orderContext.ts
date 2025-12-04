import { createContext } from "react";
import type { Supplier } from "../components/Accordion/Accordion.types";

export type Orders = {
    orders:Supplier
}

export type MedicinesContext = {
    orders:Supplier[]|undefined
    setMedicines:(newSupplier: Supplier)=>void
}

export const MedicineContext = createContext<MedicinesContext|null>(null)