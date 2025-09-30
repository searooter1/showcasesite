import ProductCard from "./ProductCard.jsx";

function ProductList({products = []}) {
    return(
        <>
            <ul className="product-list">
                {products.map((item, index) => (
                    <li key={index} className="product-list-item">
                        <ProductCard product={item}/>
                    </li>
                ))}
            </ul>
        </>
    );
}

export default ProductList;