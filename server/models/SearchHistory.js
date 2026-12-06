import mongoose from "mongoose";

const SearchHistorySchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    from:String,

    to:String,

    journeyDate:String
},
{
    timestamps:true
});

export default mongoose.model(
    "SearchHistory",
    SearchHistorySchema
);