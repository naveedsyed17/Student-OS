import mongoose from 'mongoose';

const placementSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        dsaSolved: {
            type: Number,
            default: 0,
        },
        topicsCompleted: [
            {
                topic: { type: String, required: true },
                dateCompleted: { type: Date, default: Date.now },
            },
        ],
        mockInterviews: {
            type: Number,
            default: 0,
        },
        companiesPreparing: [
            {
                name: { type: String, required: true },
                role: { type: String, required: true },
                status: { type: String, default: 'Preparing' }, // Preparing, Applied, Interviewing, Offered, Rejected
            },
        ],
        streak: {
            type: Number,
            default: 0,
        },
        lastActivityDate: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

const Placement = mongoose.model('Placement', placementSchema);
export default Placement;
