import {ProductsContext} from "./ProductsContext.js";
import Image from "next/image";

export default function ProductCard({product}) {
    return(
        <div className="product-card">
            <h2>{product.title}</h2>
            <h3>{product.description}</h3>
            <h3>{product.author}</h3>
            <p>${product.price}</p>
            <Image src={product.image}
                   alt="Product Image"
                   width={300}
                   height={200}
            />
        </div>
    );
}