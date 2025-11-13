import {createContext, useState} from 'react'
//import ProductsData from "../data/products.json";

// Components will access this via useContext
export const ProductsContext = createContext(null)

export function ProductsProvider( {children} ) {
    const [products, setProducts] = useState([]);

    return (
        <ProductsContext.Provider value={{products, setProducts}}>
            {children}
        </ProductsContext.Provider>
    )
}

export default ProductsProvider