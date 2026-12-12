import asyncHandler from 'express-async-handler';
import Finance from '../models/Finance.js';

// @desc    Get finance data
// @route   GET /api/finance
// @access  Private
const getFinance = asyncHandler(async (req, res) => {
    const finance = await Finance.findOne({ user: req.user.id });
    if (!finance) {
        res.status(404);
        throw new Error('Finance data not found');
    }
    res.status(200).json(finance);
});

// @desc    Add income
// @route   POST /api/finance/income
// @access  Private
const addIncome = asyncHandler(async (req, res) => {
    const { source, amount } = req.body;

    if (!source || !amount) {
        res.status(400);
        throw new Error('Please add source and amount');
    }

    const finance = await Finance.findOne({ user: req.user.id });
    if (!finance) {
        res.status(404);
        throw new Error('Finance data not found');
    }

    finance.income.push({ source, amount });
    await finance.save();

    res.status(201).json(finance);
});

// @desc    Add expense
// @route   POST /api/finance/expense
// @access  Private
const addExpense = asyncHandler(async (req, res) => {
    const { category, amount, description } = req.body;

    if (!category || !amount) {
        res.status(400);
        throw new Error('Please add category and amount');
    }

    const finance = await Finance.findOne({ user: req.user.id });
    if (!finance) {
        res.status(404);
        throw new Error('Finance data not found');
    }

    finance.expenses.push({ category, amount, description });
    await finance.save();

    res.status(201).json(finance);
});

// @desc    Update budget or savings goal
// @route   PUT /api/finance/goals
// @access  Private
const updateGoals = asyncHandler(async (req, res) => {
    const { monthlyBudget, savingsGoal } = req.body;

    const finance = await Finance.findOne({ user: req.user.id });
    if (!finance) {
        res.status(404);
        throw new Error('Finance data not found');
    }

    if (monthlyBudget !== undefined) finance.monthlyBudget = monthlyBudget;
    if (savingsGoal !== undefined) finance.savingsGoal = savingsGoal;

    await finance.save();

    res.status(200).json(finance);
});

// @desc    Delete income or expense item
// @route   DELETE /api/finance/:type/:id
// @access  Private
const deleteItem = asyncHandler(async (req, res) => {
    const { type, id } = req.params; // type: 'income' or 'expense'

    const finance = await Finance.findOne({ user: req.user.id });
    if (!finance) {
        res.status(404);
        throw new Error('Finance data not found');
    }

    if (type === 'income') {
        finance.income = finance.income.filter((item) => item._id.toString() !== id);
    } else if (type === 'expense') {
        finance.expenses = finance.expenses.filter((item) => item._id.toString() !== id);
    } else {
        res.status(400);
        throw new Error('Invalid type specified');
    }

    await finance.save();
    res.status(200).json(finance);
});

export { getFinance, addIncome, addExpense, updateGoals, deleteItem };
