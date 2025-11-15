import {ProductsContext} from "@/components/ProductsContext";
import {useContext, useEffect, useState} from "react";
import ProductFilter from "@/components/ProductFilter";
import ProductList from "@/components/ProductList";
import {router} from "next/client";

export default function CategoryPage( { products, error, category, page, totalProducts, totalPages}){

    const {setProducts} = useContext(ProductsContext);
    const [selectedCategory, setSelectedCategory] = useState(router.query.Category || '');

    useEffect(()=>{
        if(products) setProducts(products);
    }, [products, setProducts]);

    const handlePageChange = (newPage) => {
        const categoryForUrl = selectedCategory || router.query.Category;
        router.push(`/categories/${encodeURIComponent(categoryForUrl)}?page=${newPage}`);
    }

    return (
        <div className={'content'}>
            <section className={'card'}>
                <h1>Product in {category}</h1>
                <ProductFilter/>
                {error ? (
                    <p role={"alert"}>{error}</p>
                ) : (
                    <ProductList
                        page={page}
                        totalProducts={totalProducts}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                    />
                )}
            </section>
        </div>
    )
}

export async function getServerSideProps({ props, query}){
    const spaceId = process.env.CONTENTFUL_SPACE_ID;
    const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;
    const envId = process.env.CONTENTFUL_ENV;
    const contentType = 'product';
    const limit = 2;
    const page = parseInt(query.page || '1', 10);
    const skip = (page - 1) * limit;
    const category = query.Category || "Show all";
    let categoryValue = 0;

    switch (category.trim()) {
        case "Show all":
            categoryValue = 999;
            break;
        case "Less than $9":
            categoryValue = 9;
            break;
        case "Less than $20":
            categoryValue = 20;
            break;
        case "Less than $40":
            categoryValue = 40;
            break;
        default:
            categoryValue = 999;
    }

    console.log("Category from query:", category);
    console.log("Category value (price ceiling):", categoryValue);

    const url = `https://cdn.contentful.com/spaces/${spaceId}/environments/${envId}/entries?content_type=${contentType}&access_token=${accessToken}&limit=${limit}&skip=${skip}&fields.price[lte]=${categoryValue}`;

    try{
        console.log("Fetching product for category: " + categoryValue);
        const response = await fetch(url)
        if(!response.ok){
            console.log("Failed to fetch products from category" + category);
            throw new Error("Failed to fetch products from category");
        }

        const data = await response.json();

        const assets = data.includes?.Asset || [];

        function resolveAsset(id) {
            const asset = assets.find(a => a.sys.id === id);
            return asset?.fields?.file?.url
                ? "https:" + asset.fields.file.url
                : null;
        }

        const products = data.items.map(item => ({
            id: item.sys.id,
            title: item.fields.title,
            author: item.fields.author,
            description: item.fields.description,
            price: Number(item.fields.price),
            image: item.fields.image
                ? resolveAsset(item.fields.image.sys.id)
                : null
        }));

        const totalProducts = data.total || 0;
        const totalPages = Math.ceil(totalProducts / limit);

        return{
            props: {
                products,
                error: null,
                page,
                totalProducts,
                totalPages
            }
        }
    }
    catch(error){
        console.error('Error fetching products from category', category);
        return{
            props:{
                products: [],
                error: "failed to fetch products from category",
                page: 1,
                totalProducts: 0,
                totalPages: 1
            }
        }
    }
}