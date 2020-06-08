import mongoose from 'mongoose';

const { Schema } = mongoose;

const MapData = new Schema({
    title: {
        type: String
    },
    content: {
        type: String
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
},{
    timestamps: true,
});

module.exports = mongoose.model('MapData', MapData);
