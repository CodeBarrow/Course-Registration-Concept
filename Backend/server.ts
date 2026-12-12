import express, {type Express} from "express";
import mongoose from "mongoose";
import cors from "cors";
import CourseItem from "./models/courseItem.ts";
import "dotenv/config";

const server: Express = express();
const port: Number = 3000;
const {MONGO_URI} = process.env;

server.use(express.urlencoded({extended: true}));
server.use(express.json());
server.use(cors());


if(!MONGO_URI) {
    throw new Error("Mongo not found");
}
mongoose.connect(MONGO_URI)
.then(() => server.listen(port, () => {console.log("connected")}))
.catch((error) => console.log(error));

server.get("/",(request,response) => {
    response.send("Server is live");
});

server.get("/data", async (request,response) => {
    try {
        const data = await CourseItem.find();
        response.status(200).send(data);
    } catch (error){
        response.status(500).send(error);
    }
});
