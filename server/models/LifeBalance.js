import mongoose from 'mongoose';

const lifeBalanceSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        sleepHours: [
            {
                hours: { type: Number, required: true },
                date: { type: Date, default: Date.now },
            },
        ],
        studyHours: [
            {
                hours: { type: Number, required: true },
                date: { type: Date, default: Date.now },
            },
        ],
        workouts: [
            {
                type: { type: String, required: true },
                durationMinutes: { type: Number, required: true },
                date: { type: Date, default: Date.now },
            },
        ],
        moodLogs: [
            {
                score: { type: Number, required: true, min: 1, max: 10 }, // 1-10 scale
                note: { type: String },
                date: { type: Date, default: Date.now },
            },
        ],
        habits: [
            {
                name: { type: String, required: true },
                streak: { type: Number, default: 0 },
                goal: { type: Number, required: true },
                lastCompleted: { type: Date },
                icon: { type: String },
            },
        ],
    },
    {
        timestamps: true,
    }
);

const LifeBalance = mongoose.model('LifeBalance', lifeBalanceSchema);
export default LifeBalance;
