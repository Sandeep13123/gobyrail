import mongoose from "mongoose";

const MasterPassengerSchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    name:{
        type:String,
        required:true
    },

    age:{
        type:Number,
        required:true
    },

    gender:{
        type:String,
        required:true
    }
},
{
    timestamps:true
});

export default mongoose.model(
    "MasterPassenger",
    MasterPassengerSchema
);