import "dotenv/config";
import express from "express";
import router from "./routes/route.js";
import bodyParser from "body-parser";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(router);

app.listen(PORT, () => {
    console.log(`Application is running on port ${PORT}`);
});