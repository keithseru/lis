import mongoose from 'mongoose';
import GeoJSON from 'mongoose-geojson-schema';

const { Schema } = mongoose;

const MapData = new Schema({
    title: {
        type: String
    },
    zoom: {
        type: Number,
        default: 16
    },
    center: {
        type: mongoose.Schema.Types.Point,
    },
    content: {
        type: String,
    },
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
},{
    timestamps: true,
});

module.exports = mongoose.model('MapData', MapData);
