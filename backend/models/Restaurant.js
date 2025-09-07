const mongoose = require('mongoose');
const reviewsSchema = new mongoose.Schema(

    {
        reviewer: {
type: mongoose.Schema.Types.ObjectId,
ref: 'User',
required: true
    },
        user: String,
        rating: {
            type: Number,
            min: 1,
            max: 5,
            required: true,
        },
    text: {
        type: String,
        required: true
    }

},
 { timestamps: true }

)
const openingHoursSchema = new mongoose.Schema(
    {
        day: {
            type: String,
            enum: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
            ],
            required: true
        },
        open: String,
        closed: String,
        isClosed: { type: Boolean, default: false }
    },
    { _id: false }
)

const restaurantSchema = new mongoose.Schema(
{
        name: {
            type: String,
            required: true,
        },
        
        description: {
            type: String,
            required: true,
        },
        location: {
            type: String,
            required: true,
        },
        cuisine: String,
        openingHours: [openingHoursSchema],
        reviews: [reviewsSchema]
    },
    { timestamps: true }
)
const Restaurant = mongoose.model('Restaurant', restaurantSchema);

module.exports = Restaurant;