import ProductCard from "./ProductCard.js";
import { useContext } from "react";
import { ProductsContext } from "./ProductsContext.js";
import Link from "next/link";
import { useRouter } from "next/router";
import { AuthContext } from "@/components/AuthContext";

export default function ProductList({ page, totalPages, onPageChange }) {
    const { products, setProducts } = useContext(ProductsContext);
    const { user } = useContext(AuthContext);

    const router = useRouter();

    const handleDelete = async (productId) => {
        if (!confirm('Confirm Delete?')) return;

        try {
            const response = await fetch(`/api/products?id=${productId}`, { method: "DELETE" });

            if (response.ok) {
                handleRemove(productId);
            } else {
                alert('Failed to delete product');
            }
        } catch (err) {
            alert('Network error: failed to delete product');
        }
    }

    const handleRemove = (productId) => {
        // Always update state based on previous value
        setProducts(prevProducts => prevProducts.filter(p => p.id !== productId));
        console.log("Removing " + productId);
    }

    return (
        <>
            <ul className="product-list">
                {products.map(product => (
                    <li key={product.id}>
                        <div className="product-wrapper">
                            <button
                                className="product-card-click"
                                onClick={() => router.push("/products/" + product.id)}
                                style={{ cursor: "pointer" }}
                            >
                                <ProductCard product={product} />
                            </button>

                            {/* Admin / author actions */}
                            {(product.author === user?.email || user?.role === "admin") && (
                                <div className="action-buttons">
                                    <button>
                                        <Link
                                            href={`/dashboard/edit/${product.id}`}
                                            onClick={e => e.stopPropagation()}
                                        >
                                            Edit
                                        </Link>
                                    </button>
                                    <button
                                        onClick={e => {
                                            e.stopPropagation();
                                            handleDelete(product.id);
                                        }}
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}

                            {/* Remove button */}
                            <button
                                onClick={e => {
                                    e.stopPropagation();
                                    handleRemove(product.id);
                                }}
                            >
                                Remove
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

            <div className="pagination">
                <button disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
                    Previous
                </button>
                <span>Page {page} of {totalPages}</span>
                <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
                    Next
                </button>
            </div>
        </>
    );
}