import {useContext, useEffect, useState} from "react";
import {AuthContext} from "@/components/AuthContext";
import {CategoryContext} from "@/components/CategoryContext";
import {useRouter} from "next/router";

export default function EditProduct(){
    const {user, loading} = useContext(AuthContext);
    const { categories } = useContext(CategoryContext);
    const router = useRouter();
    const { id } = router.query;

    const [product, setProduct] = useState(null);
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [author, setAuthor] = useState('');
    const [error, setError] = useState('');
    const [category, setCategory] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if(!id || loading) return;

        if(!user){
            router.push("/");
            return;
        }

        const fetchProduct = async () => {
            try{
                const res = await fetch(`/api/products`);
                const products = await res.json();
                const found = products.find(e => e.id === id);

                if(!found){
                    setError("Products could not be found");
                    return;
                }

                if(found.author !== user.email && user.role !== "admin"){
                    setError("You can only edit your own products");
                    return;
                }

                setProduct(found);
                setTitle(found.author);
                setBody(found.body);
                setAuthor(found.author);
                setCategory(found.category);
            }
            catch(err){
                setError("Failed to load product" + error.message);
            }
        };
        fetchProduct();

    }, [id, user, loading, router, categories]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title || !body || !author || !category) return setError("Title and body are required");

        setSaving(true);
        setError('');

        try {
            const res = await fetch(`/api/products`, {
                method: "PUT",
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(id, title, body, author, category)
            });

            if(res.ok){
                router.push("/blog");
            }else{
                const data = await res.json();
                setError(data.error || "Failed to update product");
            }
        } catch (err) {
            setError("Failed to update product" + error.message);
        } finally {
            setSaving(false);
        }
    };

    if(loading) return <p>Loading...</p>;
    if(error) return <section className={'card'}><p style={{color: 'red'}}>{error}</p></section>;
    if(!product) return <p>No product found</p>;

    return (
        <section className={card}>
            <h1>Edit POst</h1>

            <form onSubmit={handleSubmit} className={'product-form'}>
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Enter your content"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    required
                    style={{width: '100%', padding: '0.5rem', borderRadius: '10px', border: '1px solid var(--border)'}}
                />

                <input
                    type={'text'}
                    placeholder={'Author'}
                    value={author}
                    readOnly
                    style={{color: '#f0f0f0'}}
                />

                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                    ))}
                </select>

            </form>
        </section>
    )
}