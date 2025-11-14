import {useContext} from "react";
import {ProductsContext} from "@/components/ProductsContext";
import {useRouter} from "next/router";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import defaultImage from "@/public/assets/images/defaultImage.jpg";
//import ProductCard from "../ui/ProductCard.js";

export default function ProductDetail() {

    const router = useRouter();

    const { id } = router.query;
    const productIndex = parseInt(id);


    const {products} = useContext(ProductsContext);

    const product = id ? products.find(product => product.id === id) : null;

    const safeImage = product?.image || defaultImage;

    return (
        <>
                <section className="card">
                    <h1>{product.title}</h1>
                    <h2>{product.author}</h2>
                    <h2>{product.description}</h2>
                    <h3>${product.price}</h3>
                    <Image src={safeImage}
                           alt="Product Image"
                           width={300}
                           height={200}
                    />
                </section>
        </>
    );
}