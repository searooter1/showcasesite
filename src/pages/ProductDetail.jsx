import {useParams} from "react-router";
import products from "../data/products.json";
//import ProductCard from "../ui/ProductCard.jsx";

function ProductDetail() {
    const { id } = useParams();

    const productIndex = parseInt(id);

    const product = products[productIndex - 1];

    if (!product) {
        return <p>Product not found.</p>;
    }

    return (
        <section className="card">
            <h1>Product {id}</h1>

            <section className="card">
                <h2>{product.name}</h2>
                <h3>${product.price}</h3>
                <p>{product.description}</p>
                <img src={`/assets/${product.image}`} alt="Product Image"/>
            </section>
        </section>
    );
}

export default ProductDetail;