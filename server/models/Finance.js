import mongoose from 'mongoose';

const financeSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        income: [
            {
                source: { type: String, required: true },
                amount: { type: Number, required: true },
                date: { type: Date, default: Date.now },
            },
        ],
        expenses: [
            {
                category: { type: String, required: true },
                amount: { type: Number, required: true },
                description: { type: String },
                date: { type: Date, default: Date.now },
            },
        ],
        savingsGoal: {
            type: Number,
            default: 0,
        },
        monthlyBudget: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

const Finance = mongoose.model('Finance', financeSchema);
export default Finance;
