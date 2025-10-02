import {useState} from "react";
import {ProductsContext} from "./ProductsContext.js";
import ProductsData from "../data/products.json";

export default function ProductsProvider( {children} ) {
    const [products, setProducts] = useState(ProductsData);

    return (
        <ProductsContext.Provider value={{products}}>
            {children}
        </ProductsContext.Provider>
    )
}