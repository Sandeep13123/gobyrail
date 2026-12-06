import User from "../models/User.js";
import bcrypt from "bcryptjs";

// Get Profile
export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select("-password");

        res.json({
            success: true,
            user
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// Update Profile
export const updateProfile = async (req, res) => {
    try {

        const { name, phone, dob } = req.body;

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        user.name = name || user.name;
        user.phone = phone || user.phone;
        user.dob = dob || user.dob;

        await user.save();

        res.json({
            success: true,
            message: "Profile Updated",
            user
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
};

// Change Password
export const changePassword = async (req, res) => {

    try {

        const { currentPassword, newPassword } = req.body;

        const user = await User.findById(req.user._id);

        const matched = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!matched) {

            return res.status(400).json({
                success: false,
                message: "Current password is incorrect"
            });

        }

        user.password = await bcrypt.hash(newPassword, 10);

        await user.save();

        res.json({
            success: true,
            message: "Password Changed Successfully"
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};