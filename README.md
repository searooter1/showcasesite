## Assignment 2 Store Front Project

### **Structure**
- **Pages**
  - Pages are stored in a Pages/ folder, these are react components and are reusable.
- **Components**
  - Components like `Navbar.js` or `ProductList.js` are reusable page components, keeping the project modular.
- **Style**
  - Stylesheets are stored in the `styles/` folder and determine how the page looks on the browser. 
  `post.config.js` holds configs for postcss which ensures cross browser compatibility.
- **Context**
  - The `components/ProductContext.js` file holds a react context which allows product information to be shared all across the project.

### **Product Data**
- Product data is not held in a local file it's now stored in Contentful a CMS.
It allows us to retrieve product data with API calls instead of reading a local file.

### **Pagination**
- When calling the ContentfulAPI to retrieve product data we use `skip` & `limit` variables. These variables allow us to skip and limit the amount of objects we recieve.
Using the skip and limit technology we added next and previous buttons to the products page to limit the number of products loaded at a time.

### **Images**
- Images are optimized using NextJs `<Image>` tag this allows for optimized image loading.