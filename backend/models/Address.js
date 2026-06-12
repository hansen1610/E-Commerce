const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: [true, "Address must belong to a user"],
    },
    label: {
      type: String,
      required: [true, "Please provide a label (e.g. Home, Office)"],
      trim: true,
    },
    receiverName: {
      type: String,
      required: [true, "Please provide the receiver name"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Please provide a contact phone number"],
      trim: true,
    },
    fullAddress: {
      type: String,
      required: [true, "Please provide the full delivery address"],
      trim: true,
    },
    postalCode: {
      type: String,
      required: [true, "Please provide the postal code"],
      trim: true,
    },
    isDefault: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Ensure only one default address per user
addressSchema.pre("save", async function (next) {
  if (this.isDefault) {
    await this.constructor.updateMany(
      { user: this.user, _id: { $ne: this._id } },
      { isDefault: false }
    );
  }
  next();
});

module.exports = mongoose.model("Address", addressSchema);
