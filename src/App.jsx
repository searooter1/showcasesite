import { useState } from 'react'
import './App.css'
import {Route, Routes} from "react-router-dom";
import Footer from "./ui/Footer.jsx";
import Header from "./ui/Header.jsx";
import Navbar from "./ui/Navbar.jsx";
import Home from "./pages/Home.jsx";

function App() {
  const [count, setCount] = useState(0)

  return (
      <div className="app-container">

          <Header title="INFT3102 Product Showcase"/>
          <Navbar links={['Home']}/>

          <main className="content">
              <Routes>
                <Route path="/" component={Home} />
              </Routes>
          </main>

          <Footer/>
      </div>
)
}

export default App
