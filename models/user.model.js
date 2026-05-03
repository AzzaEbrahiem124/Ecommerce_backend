const mongoose = require("mongoose");
const validator = require('validator')
const bcryptjs = require("bcryptjs");
const userSchema = new mongoose.Schema({
    
    username: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        trim: true,
        minlength: 8,
        validate(value) {
            let password = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])");
            if (!password.test(value)) {
                throw new Error("Password must include uppercase , lowercase , numbers , speacial characters")
            }
        }

    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true,
        validate(val) {
            if (!validator.isEmail(val)) {
                throw new Error('Email is INVALID')
            }
        }
    },
    
    tokens: [
        {
            token: {
                type: String,
                required: true
            }
        }
    ],

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    }
},
   
{
    timestamps: true
});

userSchema.statics.findByCredentials = async (email, password) => {
    const user = await User.findOne({ email });

    if (!user) {
        throw new Error("Unable to login");
    }

    const isMatch = await bcryptjs.compare(password, user.password);

    if (!isMatch) {
        throw new Error("Unable to login");
    }

    return user;
};

const User = mongoose.model("User", userSchema);

module.exports = User;

