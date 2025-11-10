import {ProductsContext} from "./ProductsContext.js";

export default function ProductCard({product}) {
    return(
        <div className="product-card">
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <img src={`/assets/${product.image}`} alt="Product Image" />
        </div>
    );
}