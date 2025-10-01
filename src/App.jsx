import {Suspense} from 'react'
import './App.css'
import {Outlet, Route, Routes} from "react-router-dom";
import Footer from "./ui/Footer.jsx";
import Header from "./ui/Header.jsx";
import Navbar from "./ui/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";

function App() {
    function Layout() {
        return (
            <div className="app-container">
                <Header title="Product Showcase"/>
                <Navbar links={['Home', 'Products']}/>
                <main className="content">
                    <Outlet/>
                </main>
                <Footer/>
            </div>
        )
    }

    return (
        <Routes>
            <Route element={<Layout/>}>
                <Route path="/" element={<Home/>}/>
                <Route path="/products" element={
                    <Suspense fallback={<div>Loading Products...</div>}>
                        <Products/>
                    </Suspense>
                }/>
                <Route path="/productdetail/:id" element={
                    <Suspense fallback={<div>Loading Product...</div>}>
                        <ProductDetail/>
                    </Suspense>
                }/>
            </Route>
        </Routes>
    )
}

export default App
