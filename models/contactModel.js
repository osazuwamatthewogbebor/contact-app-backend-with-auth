const mongoose = require("mongoose");

const contactSchema = mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User",
    },
    name: {
        type: String,
        required: [true, "Please add the contact name"],
    },
    email: {
        type: String,
        required: [true, "Please add the contact email"],
    },
    age: {
        type: Number,
        required: [true, "Please add the contact age"],
    },
}, {
    timestamps: true, 
});

module.exports = mongoose.model("Contact", contactSchema);