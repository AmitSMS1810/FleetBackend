const admin = require("firebase-admin");
const { getAuth } = require("firebase-admin/auth");

const Driver = require("../models/DriverModels");
const generateToken = require("../utils/generateToken");

// ====================== Driver Register ======================

const register = async (req, res) => {
    try {
        const {
            idToken,
            name = "",
            email = "",
            vehicleType = "",
            vehicleCompany = "",
            vehicleModel = "",
            vehicleNumber = "",
            drivingLicense = "",
        } = req.body;

        if (!idToken) {
            return res.status(400).json({
                success: false,
                message: "Firebase ID Token is required",
            });
        }

        const auth = getAuth(admin.getApp());
        const decodedToken = await auth.verifyIdToken(idToken);

        const firebaseUid = decodedToken.uid;
        const phone = decodedToken.phone_number;

        if (!phone) {
            return res.status(400).json({
                success: false,
                message: "Phone number not found",
            });
        }

        let driver = await Driver.findOne({
            phoneNumber: phone,
        });

        if (driver) {
            return res.status(200).json({
                success: true,
                message: "Driver already exists",
                isNewDriver: false,
                token: generateToken(driver._id),
                driver,
            });
        }

        driver = await Driver.create({
            firebaseUid,

            fullName: name,

            phoneNumber: phone,

            email,

            vehicleType,

            vehicleCompany,

            vehicleModel,

            vehicleNumber,

            drivingLicenseNumber: drivingLicense,
        });

        return res.status(201).json({
            success: true,
            message: "Driver Registered Successfully",
            isNewDriver: true,
            token: generateToken(driver._id),
            driver,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ====================== Driver Login ======================

const login = async (req, res) => {
    try {

        const { idToken } = req.body;

        if (!idToken) {
            return res.status(400).json({
                success: false,
                message: "Firebase ID Token is required",
            });
        }

        const auth = getAuth(admin.getApp());
        const decodedToken = await auth.verifyIdToken(idToken);

        const phone = decodedToken.phone_number;

        if (!phone) {
            return res.status(400).json({
                success: false,
                message: "Phone number not found",
            });
        }

        const driver = await Driver.findOne({
            phoneNumber: phone,
        });

        if (!driver) {
            return res.status(404).json({
                success: false,
                message: "Driver not registered",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Login Successfully",
            token: generateToken(driver._id),
            driver,
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

module.exports = {
    register,
    login,
};