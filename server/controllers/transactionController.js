import Transaction from "../models/Transaction.js";

export const getTransactions = async (req, res) => {
    const transactions = await Transaction.find({
        user: req.user._id
    }).sort({ createdAt: -1 });

    res.json(transactions);
};

export const addTransaction = async (req, res) => {
    const transaction = await Transaction.create({
        user: req.user._id,
        type: req.body.type,
        amount: req.body.amount,
        description: req.body.description
    });

    res.status(201).json(transaction);
};