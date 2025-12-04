import {ProductsContext} from "./ProductsContext.js";
import Image from "next/image";
import defaultImage from '../public/assets/images/defaultImage.jpg';
import Link from "next/link";
import {useContext} from "react";
import {AuthContext} from "@/components/AuthContext";


export default function ProductCard({ product }) {
    const safeImage = product?.image || defaultImage;

    return (
        <div className="product-card" >
            <h2>{product.title}</h2>
            <p>${product.price}</p>

            <Image src={safeImage} alt="Product Image" width={300} height={200} />
        </div>
    );
}