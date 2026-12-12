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

// server.post("/data", async(request,response) => {
//     const {id, name, level, campus, method, units, group, description, seats} = request.body;
//     const newCourse = new CourseItem({id, name, level, campus, method, units, group, description, seats});
//     try{
//         await newCourse.save();
//         response.status(201).send({message: `The new course with id ${id} has been added successfully.`})
//     }catch (error) 
//     {
//         console.log(error);
//         response.status(500).send(error);
//     }
// });

// server.delete("/data/:id", async (request, response) => {
//     const id = Number(request.params.id);
//     try {
//         await CourseItem.findOneAndDelete({id})
//         response.status(200).send({message: `The course with id ${id} has been deleted successfully.`});
//     } catch (error) {
//         console.log(error);
//         response.status(500).send(error);
//     }
// });

// server.patch("/data/:id", async (request,response) => {
//     const id = Number(request.params.id);
//     const courseArticle = request.body;
//     try {
//         await CourseItem.findOneAndUpdate({id}, {...courseArticle});
//         response.status(200).send({message: `Course with id ${id} has been successfully edited.`});
//     } catch (error){
//         console.log(error);
//         response.status(500).send(error);
//     }
// })