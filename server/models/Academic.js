import mongoose from 'mongoose';

const academicSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        dailyLogs: [
            {
                subject: { type: String, required: true },
                topicsLearned: { type: String, required: true },
                topicsToLearn: { type: String, required: true },
                isCompleted: { type: Boolean, default: false },
                date: { type: Date, required: true },
            },
        ],
        events: [
            {
                title: { type: String, required: true },
                type: { type: String, required: true }, // e.g., Exam, Fest, Hackathon
                description: { type: String },
                date: { type: Date, required: true },
            }
        ],
        assignments: [
            {
                title: { type: String, required: true },
                subject: { type: String, required: true },
                dueDate: { type: Date, required: true },
                isCompleted: { type: Boolean, default: false },
            },
        ],
        subjects: [
            {
                name: { type: String, required: true },
                attendedClasses: { type: Number, default: 0 },
                totalClasses: { type: Number, default: 0 },
                color: { type: String, default: 'bg-blue-500' },
            }
        ],
        semesterGoal: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

const Academic = mongoose.model('Academic', academicSchema);
export default Academic;
