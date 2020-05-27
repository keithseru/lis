import mongoose from 'mongoose'

const { Schema } = mongoose;

const MapData = new Schema({
    content: {
        type: String
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
});

module.exports = mongoose.model('MapData', MapData);
