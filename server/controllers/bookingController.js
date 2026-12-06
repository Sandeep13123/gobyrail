import Booking from "../models/Booking.js";

function randomPNR(){
    return Math.floor(
        1000000000+Math.random()*9000000000
    ).toString();
}

function randomCoach(cls){

    if(cls==="1A") return "A"+(1+Math.floor(Math.random()*2));
    if(cls==="2A") return "A"+(3+Math.floor(Math.random()*4));
    if(cls==="3A") return "B"+(1+Math.floor(Math.random()*8));
    if(cls==="SL") return "S"+(1+Math.floor(Math.random()*12));

    return "D"+(1+Math.floor(Math.random()*4));

}

function randomSeat(){
    return String(
        1+Math.floor(Math.random()*72)
    );
}

export const createBooking=async(req,res)=>{

try{

const booking=await Booking.create({

pnr:randomPNR(),

user:req.user._id,

trainNo:req.body.trainNo,

trainName:req.body.trainName,

from:req.body.from,

to:req.body.to,

journeyDate:req.body.journeyDate,

travelClass:req.body.travelClass,

coach:randomCoach(req.body.travelClass),

seatNo:randomSeat(),

status:req.body.status,

fare:req.body.fare,

passengers:req.body.passengers

});

res.status(201).json({

success:true,

booking

});

}catch(err){

res.status(500).json({

success:false,

message:err.message

});

}

};

export const myBookings=async(req,res)=>{

const bookings=await Booking.find({

user:req.user._id

}).sort({

createdAt:-1

});

res.json(bookings);

};

export const cancelBooking=async(req,res)=>{

await Booking.findByIdAndDelete(

req.params.id

);

res.json({

success:true,

message:"Booking Cancelled"

});
};