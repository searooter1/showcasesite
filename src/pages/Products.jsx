import {Link} from "react-router-dom";

function Products() {
    return (
        <>
            { /* Test */ }
            <section className="card">
                <Link to={`/product/${1}`}>Test Product 1</Link>
            </section>

            <section className="card">
                <Link to={`/product/${2}`}>Test Product 2</Link>
            </section>
        </>
    );
}

export default Products;