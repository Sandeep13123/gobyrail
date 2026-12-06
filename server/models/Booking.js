import mongoose from "mongoose";

const PassengerSchema = new mongoose.Schema({
    name: String,
    age: Number,
    gender: String,
    berthPreference: String,
    allottedBerth: String
});

const BookingSchema = new mongoose.Schema(
{
    pnr:{
        type:String,
        unique:true
    },

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    trainNo:String,
    trainName:String,

    from:String,
    to:String,

    journeyDate:String,

    travelClass:String,

    coach:String,

    seatNo:String,

    status:{
        type:String,
        enum:["CNF","RAC","WL"],
        default:"CNF"
    },

    fare:Number,

    passengers:[PassengerSchema]

},
{
    timestamps:true
});

export default mongoose.model("Booking",BookingSchema);