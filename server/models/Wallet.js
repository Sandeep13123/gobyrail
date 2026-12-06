import mongoose from "mongoose";

const WalletSchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        unique:true
    },

    balance:{
        type:Number,
        default:5000
    },

    transactions:[
        {
            type:{
                type:String,
                enum:["Credit","Debit"]
            },

            amount:Number,

            description:String,

            date:{
                type:Date,
                default:Date.now
            }
        }
    ]

},
{
    timestamps:true
});

export default mongoose.model("Wallet",WalletSchema);