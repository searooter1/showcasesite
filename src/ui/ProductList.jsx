import ProductCard from "./ProductCard.jsx";
import products from "../data/products.json";
import {useNavigate} from "react-router";
import {useContext} from "react";

function ProductList() {
    const navigate = useNavigate();

    return(
        <ul className="product-list">
            {products.map((item, index) => (
                <button key={index} className="card" onClick={() => navigate("/productdetail/" + item.id)}>
                    <ProductCard product={item}/>
                </button>
            ))}
        </ul>
    );
}

export default ProductList;