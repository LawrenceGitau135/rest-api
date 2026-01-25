import express from "express";
import usersRoutes from "./routes/v1/usersRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

connectDB();

//this is middleware that will parse the JSON bodies 
app.use(express.json());

app.use("/api/v1/users", usersRoutes);

app.listen(PORT, () => {
  console.log("server started on PORT:", PORT);
});

//connection strings
//mongodb+srv://odhiamboian096_db_user:JWU9ewJDNU44Mo6z@cluster0.5fgnkcy.mongodb.net/?appName=Cluster0