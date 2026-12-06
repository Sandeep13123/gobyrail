import MasterPassenger from "../models/MasterPassenger.js";

export const getPassengers = async (req, res) => {
    const passengers = await MasterPassenger.find({
        user: req.user._id
    });

    res.json(passengers);
};

export const addPassenger = async (req, res) => {

    const passenger = await MasterPassenger.create({
        user: req.user._id,
        name: req.body.name,
        age: req.body.age,
        gender: req.body.gender
    });

    res.status(201).json(passenger);

};

export const deletePassenger = async (req, res) => {

    await MasterPassenger.findByIdAndDelete(
        req.params.id
    );

    res.json({
        success: true
    });

};