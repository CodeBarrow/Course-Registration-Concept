import mongoose from "mongoose";

const CourseItemSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true,
    },
    code: {
        type: String,
        required: true,
    },
    name: {
        type:String,
        required: true,
    },
    level: {
        type:Number,
        required: true,
    },
    campus: {
        type:String,
        enum:["Kingston","Brockville","Cornwall"],
        required: true,
    },
    method: {
        type: String,
        enum:["In-Person", "Online"],
        required: true,
    },
    units: {
        type:Number,
        required: true,
    },
    group: {
        type:String,
        required: true,
    },
    description: {
        type:String,
        required: true,
    },
    seats: {
        type:Number,
        required: true,
    },


})

export default mongoose.model("CourseItem",CourseItemSchema,"Course-Registration-Concept");