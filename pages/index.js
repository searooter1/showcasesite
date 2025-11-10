import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
      <div className="app-container">
        <Header title="Product Showcase" />
        <Navbar links={['Home', 'Products']} />
        <main className="content">
          <section className="card">
            <h1>Product Showcase</h1>
            <p>Welcome to the Product Showcase Website!</p>
          </section>
        </main>
        <Footer />
      </div>
  );
}