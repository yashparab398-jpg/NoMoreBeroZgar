import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";


export const register = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, password, role } = req.body;

        if (!fullname || !email || !phoneNumber || !password || !role) {
            return res.status(400).json({ message: "Missing fields", success: false });
        }

        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({ message: "User exists", success: false });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        let profilePhoto = "";

        if (req.file) {
            const fileUri = getDataUri(req.file);
            const cloud = await cloudinary.uploader.upload(fileUri.content, {
                resource_type: "image"
            });
            profilePhoto = cloud.secure_url;
        }

        await User.create({
            fullname,
            email,
            phoneNumber,
            password: hashedPassword,
            role,
            profile: { profilePhoto }
        });

        res.status(201).json({ message: "Account created", success: true });

    } catch (err) {
        console.log(err);
    }
};


export const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        let user = await User.findOne({ email });

        if (!user) return res.status(400).json({ message: "Invalid", success: false });

        const match = await bcrypt.compare(password, user.password);

        if (!match || role !== user.role) {
            return res.status(400).json({ message: "Invalid", success: false });
        }

        const token = jwt.sign({ userId: user._id }, process.env.SECRET_KEY, { expiresIn: "1d" });

        res.cookie("token", token, {
            httpOnly: true,
            sameSite: "lax",
            secure: false
        }).json({
            user,
            success: true
        });

    } catch (err) {
        console.log(err);
    }
};


export const logout = async (req, res) => {
    res.cookie("token", "", { maxAge: 0 }).json({
        message: "Logged out",
        success: true
    });
};


export const updateProfile = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, bio, skills } = req.body;

        const user = await User.findById(req.id);

        if (!user) return res.status(400).json({ message: "User not found" });

        if (fullname) user.fullname = fullname;
        if (email) user.email = email;
        if (phoneNumber) user.phoneNumber = phoneNumber;
        if (bio) user.profile.bio = bio;
        if (skills) user.profile.skills = skills.split(",");

        if (req.file) {
            const fileUri = getDataUri(req.file);

            const cloud = await cloudinary.uploader.upload(fileUri.content, {
                resource_type: "raw"
            });

            user.profile.resume = cloud.secure_url;
            user.profile.resumeOriginalName = req.file.originalname;
        }

        await user.save();

        res.json({ user, success: true });

    } catch (err) {
        console.log(err);
    }
};


export const getAllUsers = async (req, res) => {
    const users = await User.find({ _id: { $ne: req.id } }).select("-password");
    res.json({ users, success: true });
};


export const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.id).select("-password");

        return res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch user"
        });
    }
};