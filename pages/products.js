import ProductList from "@/components/ProductList";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Products() {
    return (
        <div className="app-container">
            <Header title="Product Showcase" />
            <Navbar links={['Home', 'Products']} />
            <main className="content">
                <ProductList/>
            </main>
            <Footer />
        </div>
    );
}