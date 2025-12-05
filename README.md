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
- Images are optimized using Next.Js `<Image>` tag this allows for optimized image loading.

### **Authentication**
- Users are now authenticated using JWT tokens.
- The AuthContext.js file manages user login state and role (user/admin) across the app.
- Protected routes ensure that only authorized users can edit or delete products.

### **Editing Products**
- Users can edit their own products via the Edit Product page (pages/dashboard/edit/[id].js).
- Admin users can edit any product.
- The editing form fetches product data directly from Contentful and updates entries using the Contentful Management API (CMA).
- Required fields for a product include title, description, author, and price.

### **Deleting Products**
- Users can delete their own products; admins can delete any product.
- Deletion removes both the published and draft versions of the product in Contentful.
- RBAC (role-based access control) ensures users cannot delete other users’ products.

### **Contentful Integration**
- Product data is stored in Contentful, using both the Delivery API (CDA) for fetching and Management API (CMA) for creating, updating, and deleting products.

### **Admin Dashboard**
- Admin dashboard only accessible when logged in as with an admin role.