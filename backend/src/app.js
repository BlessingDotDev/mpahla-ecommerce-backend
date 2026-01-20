import express from 'express';
import cors from 'cors';
import productRoutes  from './routes/productRoutes.js';
import cartRoutes  from './routes/cartRoutes.js';
import orderRoutes  from './routes/orderRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/category", categoryRoutes);

export default app;
