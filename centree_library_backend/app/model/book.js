const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    price:{
        type:String,
        required:true,
    },
    genre:{
        type:String,
        required:true,
    },
    publisher:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    image: [
        {
            url: String,
            public_id: String,
            filePath: String
        }
    ],
    isActive: {
        type: Boolean,
        default: true
    }
},{
    timestamps:true,
    versionKey: false
});

const BookModel = mongoose.model('book', BookSchema);

module.exports = BookModel;