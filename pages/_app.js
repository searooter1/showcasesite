import "@/styles/index.css";
import ProductsProvider from "@/components/ProductsContext.js";
import {CategoryProvider} from "@/components/CategoryContext";
import Layout from "@/components/Layout";

export default function App({ Component, pageProps }) {
  return (
      <ProductsProvider>
          <CategoryProvider>
              <Layout>
                  <Component {...pageProps} />
              </Layout>
          </CategoryProvider>
      </ProductsProvider>
  );
}
