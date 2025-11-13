import {ProductsContext} from "./ProductsContext.js";
import Image from "next/image";

export default function ProductCard({product}) {
    return(
        <div className="product-card">
            <h3>{product.title}</h3>
            <p>${product.price}</p>
            <Image src={product.image}
                   alt="Product Image"
                   width={300}
                   height={200}
            />
        </div>
    );
}