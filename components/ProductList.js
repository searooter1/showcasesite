import ProductCard from "./ProductCard.js";
import {useContext, useState} from "react";
import {ProductsContext} from "./ProductsContext.js";
import Link from "next/link";
import {useRouter} from "next/router";

export default function ProductList({page, totalProducts, totalPages, onPageChange}) {
    const [maxPrice, setMaxPrice] = useState(999);

    const {products, setProducts} = useContext(ProductsContext);

    const router = useRouter();

    const filteredProducts = products.filter(product => product.price < maxPrice);

    return(
        <>

            <ul className="product-list">
                {filteredProducts.map((product) => (
                    <li key={product.id}>
                        <button key={product.id} onClick={() => router.push("/products/" + product.id)}>
                            <ProductCard product={product}/>
                        </button>
                    </li>
                ))}
            </ul>
            <div className="pagination">
                <button disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
                    Previous
                </button>
                <span>Page {page} of {totalPages}</span>
                <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
                    Next
                </button>
            </div>
        </>
    );
}