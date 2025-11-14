import {ProductsContext} from "./ProductsContext.js";
import Image from "next/image";
import defaultImage from '../public/assets/images/defaultImage.jpg';


export default function ProductCard({product}) {
    const safeImage = product.image || defaultImage;
    return(
        <div className="product-card">
            <h2>{product.title}</h2>
            <h3>{product.description}</h3>
            <h3>{product.author}</h3>
            <p>${product.price}</p>
            <Image src={safeImage}
                   alt="Product Image"
                   width={300}
                   height={200}
            />
        </div>
    );
}