const mongoose = require('mongoose');

const FeedbackSchema = new mongoose.Schema({
    fbname:{
        type:String,
        required:true
    },
    fbmail:{
        type:String,
        required:true
    },
    fbphone:{
        type:String,
        required:true,
    },
    fbsub:{
        type:String,
        required:true,
    },
    fbmessage:{
        type:String,
        required:true
    }
},{
    timestamps:true,
    versionKey: false
});

const FeedbackModel = mongoose.model('feedback', FeedbackSchema);

module.exports = FeedbackModel;