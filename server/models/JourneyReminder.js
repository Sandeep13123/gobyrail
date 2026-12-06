import mongoose from "mongoose";

const JourneyReminderSchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    title:{
        type:String,
        required:true
    },

    reminderTime:{
        type:Date,
        required:true
    }
},
{
    timestamps:true
});

export default mongoose.model(
    "JourneyReminder",
    JourneyReminderSchema
);