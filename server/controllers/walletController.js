import Wallet from "../models/Wallet.js";

export const getWallet = async (req, res) => {
    try {

        let wallet = await Wallet.findOne({ user: req.user._id });

        if (!wallet) {
            wallet = await Wallet.create({ user: req.user._id });
        }

        res.json(wallet);

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
};

export const addMoney = async (req, res) => {

    try {

        const amount = Number(req.body.amount);

        let wallet = await Wallet.findOne({ user: req.user._id });

        if (!wallet) {
            wallet = await Wallet.create({ user: req.user._id });
        }

        wallet.balance += amount;

        wallet.transactions.push({
            type: "Credit",
            amount,
            description: "Money Added"
        });

        await wallet.save();

        res.json(wallet);

    } catch (err) {

        res.status(500).json({
            success:false,
            message:err.message
        });

    }

};

export const debitMoney = async (req,res)=>{

    try{

        const amount = Number(req.body.amount);

        let wallet = await Wallet.findOne({user:req.user._id});

        if(!wallet){

            return res.status(404).json({
                success:false,
                message:"Wallet not found"
            });

        }

        if(wallet.balance < amount){

            return res.status(400).json({
                success:false,
                message:"Insufficient Balance"
            });

        }

        wallet.balance -= amount;

        wallet.transactions.push({
            type:"Debit",
            amount,
            description:"Ticket Booking"
        });

        await wallet.save();

        res.json(wallet);

    }catch(err){

        res.status(500).json({
            success:false,
            message:err.message
        });

    }

};