import ProductCard from "./ProductCard.jsx";
import {useNavigate} from "react-router";
import {useContext, useState} from "react";
import {ProductsContext} from "../context/ProductsContext.js";

function ProductList() {

    const navigate = useNavigate();

    const [maxPrice, setMaxPrice] = useState(999);

    const {products} = useContext(ProductsContext);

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
                    <button key={product.id} className="card" onClick={() => navigate("/productdetail/" + product.id)}>
                        <ProductCard product={product}/>
                    </button>
                ))}
            </ul>
        </>
    );
}

export default ProductList;