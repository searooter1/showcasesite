import {useContext} from "react";
import {ProductsContext} from "@/components/ProductsContext";
import {useRouter} from "next/router";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
//import ProductCard from "../ui/ProductCard.js";

export default function ProductDetail() {

    const router = useRouter();

    const { id } = router.query;
    const productIndex = parseInt(id);

    const {products} = useContext(ProductsContext);

    const product = id ? products.find(product => product.id === id) : null;

    if (!product) {
        return <p>Product not found.</p>;
    }

    return (
        <div className="app-container">
            <Header title="Product Showcase" />
            <Navbar links={['Home', 'Products']} />
            <main className="content">
                <section className="card">
                    <h2>{product.title}</h2>
                    <h3>${product.price}</h3>
                    <p>{product.description}</p>
                    <Image src={`/assets/${product.image}`}
                           alt="Product Image"
                           width={300}
                           height={200}
                    />
                </section>
            </main>
            <Footer />
        </div>
    );
}