export type Supplier = {
    id: number,
    name: string,
    medicines: Medicine[]
  }
  export interface AccordionProps extends Supplier {}

 export type Medicine = {
        id: number,
        name: string,
        price: number
      }
      