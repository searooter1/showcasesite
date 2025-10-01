import ProductCard from "./ProductCard.jsx";
import products from "../data/products.json";
import {useNavigate} from "react-router";
import {useState} from "react";

function ProductList() {

    const navigate = useNavigate();

    const [maxPrice, setMaxPrice] = useState(999);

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
                {filteredProducts.map((item, index) => (
                    <button key={index} className="card" onClick={() => navigate("/productdetail/" + item.id)}>
                        <ProductCard product={item}/>
                    </button>
                ))}
            </ul>
        </>
    );
}

export default ProductList;