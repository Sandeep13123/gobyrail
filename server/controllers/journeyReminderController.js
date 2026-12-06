import JourneyReminder from "../models/JourneyReminder.js";

export const getReminders = async (req, res) => {

    const reminders = await JourneyReminder.find({
        user: req.user._id
    }).sort({ reminderTime: 1 });

    res.json(reminders);

};

export const addReminder = async (req, res) => {

    const reminder = await JourneyReminder.create({
        user: req.user._id,
        title: req.body.title,
        reminderTime: req.body.reminderTime
    });

    res.status(201).json(reminder);

};

export const deleteReminder = async (req, res) => {

    await JourneyReminder.findByIdAndDelete(req.params.id);

    res.json({
        success: true
    });

};