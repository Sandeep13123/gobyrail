import mongoose from "mongoose";

const TransactionSchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    type:{
        type:String,
        enum:["Credit","Debit"],
        required:true
    },

    amount:{
        type:Number,
        required:true
    },

    description:{
        type:String,
        required:true
    }
},
{
    timestamps:true
});

export default mongoose.model("Transaction",TransactionSchema);