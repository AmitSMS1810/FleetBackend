const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema(
  {
    // Firebase
    firebaseUid: {
      type: String,
      required: true,
      unique: true,
    },

    // Personal Details
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    phoneNumber: {
      type: String,
      required: true,
      unique: true,
    },

    email: {
      type: String,
      default: "",
      lowercase: true,
      trim: true,
    },

    profileImage: {
      type: String,
      default: "",
    },

    // Verification
    isVerified: {
      type: Boolean,
      default: false,
    },

    // Driver Status
    isOnline: {
      type: Boolean,
      default: false,
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },

    // Vehicle Details
    vehicleType: {
      type: String,
      enum: ["Bike", "Auto", "Car"],
      required: true,
    },

    vehicleCompany: {
      type: String,
      required: true,
    },

    vehicleModel: {
      type: String,
      required: true,
    },

    vehicleColor: {
      type: String,
      default: "",
    },

    vehicleYear: {
      type: Number,
      default: null,
    },

    vehicleNumber: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    // Documents
    drivingLicenseNumber: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },

    drivingLicenseImage: {
      type: String,
      default: "",
    },

    rcImage: {
      type: String,
      default: "",
    },

    insuranceImage: {
      type: String,
      default: "",
    },

    aadhaarNumber: {
      type: String,
      default: "",
    },

    aadhaarImage: {
      type: String,
      default: "",
    },

    // Live Location
    currentLocation: {
      latitude: {
        type: Number,
        default: 0,
      },

      longitude: {
        type: Number,
        default: 0,
      },
    },

    // Statistics
    totalTrips: {
      type: Number,
      default: 0,
    },

    totalEarning: {
      type: Number,
      default: 0,
    },

    rating: {
      type: Number,
      default: 5,
    },

    // Driver Approval
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Driver", driverSchema);