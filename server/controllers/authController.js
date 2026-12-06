import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// ============================
// REGISTER USER
// ============================
export const registerUser = async (req, res) => {
    try {
        const { name, email, phone, dob, password } = req.body;

        if (!name || !email || !phone || !dob || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const emailExists = await User.findOne({ email });

        if (emailExists) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        const phoneExists = await User.findOne({ phone });

        if (phoneExists) {
            return res.status(400).json({
                success: false,
                message: "Phone number already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            phone,
            dob,
            password: hashedPassword
        });

        res.status(201).json({
            success: true,
            token: generateToken(user._id),
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone
            }
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};

// ============================
// LOGIN USER
// ============================
export const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid Email or Password"
            });
        }

        const matched = await bcrypt.compare(
            password,
            user.password
        );

        if (!matched) {
            return res.status(400).json({
                success: false,
                message: "Invalid Email or Password"
            });
        }

        res.json({
            success: true,
            token: generateToken(user._id),
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone
            }
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

// ============================
// GET PROFILE
// ============================
export const getProfile = async (req, res) => {

    const user = await User.findById(req.user.id).select("-password");

    res.json(user);

};