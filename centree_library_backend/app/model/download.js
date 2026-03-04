const mongoose = require('mongoose');

const { Schema } = mongoose

const DownloadSchema = new Schema({
    bookId:{
        type:Schema.Types.ObjectId,
        ref:'book',
        required:true
    },
    userId:{
        type:Schema.Types.ObjectId,
        ref:'user',
        required:true
    }
},{
    timestamps:true,
    versionKey: false
});

const DownloadModel = mongoose.model('download', DownloadSchema);

module.exports = DownloadModel;