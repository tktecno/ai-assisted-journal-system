import express from "express"
import cors from "cors"
import dotenv from "dotenv";
dotenv.config();
import router from "./routes/routes.js"

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/journal", router);
import db from "./db.js";


const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});