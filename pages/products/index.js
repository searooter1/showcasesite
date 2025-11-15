import ProductList from "@/components/ProductList";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {ProductsContext} from "@/components/ProductsContext";
import {useContext, useEffect} from "react";
import {useRouter} from "next/router";
import {error} from "next/dist/build/output/log";
import ProductFilter from "@/components/ProductFilter";

function ProductsPage({products, error, page, totalProducts, totalPages}) {

    const {setProducts} = useContext(ProductsContext);
    const router = useRouter();

    useEffect(() =>{
        if(products) setProducts(products);
    }, [products, setProducts]);

    const handlePageChange = (newPage) => {
        router.push(`/products?page=${newPage}`);
    }

    if(products){
        console.log("Setting products in context");
        setProducts(products);
    }

    return (
        <>
                {error ? (
                    <p role="alert">{error}</p>
                ) : (
                    <>
                        <section className={'card'}><ProductFilter/></section>
                        <ProductList
                        page={page}
                            totalPages={totalPages}
                            totalProducts={totalProducts}
                            onPageChange={handlePageChange}
                        />
                    </>
                )}
        </>
    );
}

export async function getServerSideProps({query}) {
    const spaceId = process.env.CONTENTFUL_SPACE_ID;
    const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;
    const envId = process.env.CONTENTFUL_ENV || 'master';
    const contentType = 'product';

    const limit= 2; // Number of posts per page
    const page = parseInt(query.page || '1', 10);
    const skip = (page - 1) * limit;

    const url = `https://cdn.contentful.com/spaces/${spaceId}/environments/${envId}/entries?content_type=${contentType}&access_token=${accessToken}&limit=${limit}&skip=${skip}`;

    // Get data from contentful
    try{
        console.log("Getting products from contentful:" + url);
        const response = await fetch(url);

        if(!response.ok){
            console.log("Failed to fetch product from ContentFul: ", response.status, response.statusText);
            throw new Error("Failed to fetch Contentful posts")
        }

        const data = await response.json();
        console.log("API RESPONSE:", data);
        if(!data.items || data.items.length === 0){
            console.log("No published products from contentful api");
        }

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

        return {
            props: {
                products,
                error: null,
                page,
                totalPages,
                totalProducts,
            }
        }

    } catch (error) {
        console.log("Error in getServerSideProps: ", error.message);
        return {
            props: {
                products: null,
                error: "Failed to fetch products" + error.message,
                page: 1,
                totalPages: 1,
                totalProducts: 0
            }
        };

    }
}

export default ProductsPage