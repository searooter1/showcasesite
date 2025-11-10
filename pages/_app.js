import "@/styles/index.css";
import ProductsProvider from "@/components/ProductsContext.js";

export default function App({ Component, pageProps }) {
  return (
      <ProductsProvider>
        <Component {...pageProps} />;
      </ProductsProvider>
  );
}
