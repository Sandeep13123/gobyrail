import Notification from "../models/Notification.js";

export const getNotifications = async (req, res) => {

    const notifications = await Notification.find({
        user: req.user._id
    }).sort({ createdAt: -1 });

    res.json(notifications);

};

export const addNotification = async (req, res) => {

    const notification = await Notification.create({
        user: req.user._id,
        title: req.body.title,
        message: req.body.message
    });

    res.status(201).json(notification);

};

export const markAsRead = async (req, res) => {

    const notification = await Notification.findById(req.params.id);

    if (!notification) {
        return res.status(404).json({
            success: false
        });
    }

    notification.isRead = true;

    await notification.save();

    res.json(notification);

};