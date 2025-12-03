import ProductList from "@/components/ProductList";
import {useContext, useEffect} from "react";
import {ProductsContext} from "@/components/ProductsContext";

export default function AuthorPage( { products, author, page } ) {

    const {setProducts} = useContext(ProductsContext);

    useEffect( () => {
        if( products ) setProducts(products);
    }, [products, setProducts]);

    return(
        <section className={"card"}>
            <h1>Products by Author {author} - Page {page}</h1>
            <ProductList
                products={products}
                pages={page}
                totalProducts={products.length}
                totalPages={1}/>
        </section>
    )
}

export async function getStaticProps( { params } ) {
    const {name} = params;

    const response = await fetch(`http://localhost:3000/api/products?author=${encodeURIComponent(name)}`);

    const products = await response.json();

    return{
        props: {
            products,
            author: name,
            page: 1     //hardcoded for now but otherwise get from the route
        }
    }
}