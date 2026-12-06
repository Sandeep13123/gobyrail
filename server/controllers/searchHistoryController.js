import SearchHistory from "../models/SearchHistory.js";

export const addSearch = async (req, res) => {
    const search = await SearchHistory.create({
        user: req.user._id,
        from: req.body.from,
        to: req.body.to,
        journeyDate: req.body.journeyDate
    });

    res.status(201).json(search);
};

export const getSearchHistory = async (req, res) => {

    const history = await SearchHistory
        .find({ user: req.user._id })
        .sort({ createdAt: -1 })
        .limit(20);

    res.json(history);

};

export const clearSearchHistory = async (req, res) => {

    await SearchHistory.deleteMany({
        user: req.user._id
    });

    res.json({
        success: true
    });

};