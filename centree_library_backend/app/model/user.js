const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    fname: {
        type: String,
        required: true
    },
    lname: {
        type: String,
        required: true
    },
    mail: {
        type: String,
        required: true,
    },
    userid: {
        type: String,
        required: true,
    },
    pwd: {
        type: String,
        required: true
    },
    profimg: [
        {
            url: {
                type: String,
                required: true
            },
            publicId: {
                type: String,
                required: true
            }
        }
    ],
    isAdmin: {
        type: Boolean,
        default: false
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    isActive: {
        type: Boolean,
        default: true
    },
    subscribedTill: {
        type: Date,
        default: ''
    }
}, {
    timestamps: true,
    versionKey: false
});

const UserModel = mongoose.model('user', UserSchema);

module.exports = UserModel;