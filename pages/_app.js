import "@/styles/index.css";
import ProductsProvider from "@/components/ProductsContext.js";
import {CategoryProvider} from "@/components/CategoryContext";
import Layout from "@/components/Layout";
import {AuthProvider} from "@/components/AuthContext";

export default function App({ Component, pageProps }) {
  return (
      <ProductsProvider>
          <CategoryProvider>
              <AuthProvider>
                  <Layout>
                      <Component {...pageProps} />
                  </Layout>
              </AuthProvider>
          </CategoryProvider>
      </ProductsProvider>
  );
}
