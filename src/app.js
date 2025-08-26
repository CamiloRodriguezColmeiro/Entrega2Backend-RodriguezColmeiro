import express from "express";
import { engine } from "express-handlebars";
import { Server } from "socket.io";
import productsRouter from "./routes/products.routes.js";
import cartsRouter from "./routes/carts.routes.js";
import ProductManager from "./dao/managers/ProductManager.js";
import viewsRouter from "./routes/views.routes.js";

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("./src/public"));

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");

app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);
app.use("/", viewsRouter);

const httpServer = app.listen(PORT, () =>
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
);
const io = new Server(httpServer);

const productManager = new ProductManager("./src/data/products.json");

io.on("connection", async (socket) => {
  console.log("Cliente conectado");

  const products = await productManager.getProducts();
  socket.emit("products", products);

  socket.on("newProduct", async (productData) => {
    const newProduct = await productManager.addProduct(productData);
    const updatedProducts = await productManager.getProducts();
    io.emit("products", updatedProducts); 
  });


  socket.on("deleteProduct", async (id) => {
    await productManager.deleteProduct(id);
    const updatedProducts = await productManager.getProducts();
    io.emit("products", updatedProducts);
  });
});