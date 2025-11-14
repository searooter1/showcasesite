import "@/styles/index.css";
import ProductsProvider from "@/components/ProductsContext.js";
import {CategoryProvider} from "@/components/CategoryContext";

export default function App({ Component, pageProps }) {
  return (
      <ProductsProvider>
          <CategoryProvider>
              <Component {...pageProps} />;
          </CategoryProvider>
      </ProductsProvider>
  );
}
