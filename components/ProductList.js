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
            <select value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))}>
                <option value={999}>See all</option>
                <option value={10}>Less than $10</option>
                <option value={20}>less than $20</option>
                <option value={40}>less than $40</option>
            </select>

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