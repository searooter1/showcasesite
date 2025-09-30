import {useParams} from "react-router";

function Product() {
    const { id } = useParams();

    return (
        <>
            <section className="card">
                <h1>Product {id}</h1>
                <p>TODO</p>
            </section>
        </>
    );
}

export default Product;