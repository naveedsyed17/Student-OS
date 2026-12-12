import asyncHandler from 'express-async-handler';
import Placement from '../models/Placement.js';

// Helper to calculate streak
const updateStreak = (placement) => {
  const now = new Date();
  const lastActivity = new Date(placement.lastActivityDate);

  // Normalize both dates to midnight to easily compare calendar days difference correctly
  const nowDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const lastDate = new Date(lastActivity.getFullYear(), lastActivity.getMonth(), lastActivity.getDate());

  const diffTime = Math.abs(nowDate - lastDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    placement.streak += 1; // Consecutive day
  } else if (diffDays > 1) {
    placement.streak = 1; // Reset streak
  }
  // if diffDays === 0, same calendar day, streak stays the same

  placement.lastActivityDate = now;
};


// @desc    Get placement data
// @route   GET /api/placement
// @access  Private
const getPlacement = asyncHandler(async (req, res) => {
  const placement = await Placement.findOne({ user: req.user.id });
  if (!placement) {
    res.status(404);
    throw new Error('Placement data not found');
  }

  // Auto-update streak strictly on fetch might reset it unexpectedly
  // We'll calculate current visual streak on frontend mostly, 
  // but if difference > 1 day, we can reset here
  const now = new Date();
  const lastActivity = new Date(placement.lastActivityDate);
  const nowDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const lastDate = new Date(lastActivity.getFullYear(), lastActivity.getMonth(), lastActivity.getDate());

  const diffTime = Math.abs(nowDate - lastDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays > 1) {
    placement.streak = 0;
    await placement.save();
  }

  res.status(200).json(placement);
});

// @desc    Increment DSA Solved
// @route   PUT /api/placement/dsa
// @access  Private
const incrementDSA = asyncHandler(async (req, res) => {
  const placement = await Placement.findOne({ user: req.user.id });
  if (!placement) {
    res.status(404);
    throw new Error('Placement data not found');
  }

  placement.dsaSolved += 1;
  updateStreak(placement);

  await placement.save();
  res.status(200).json(placement);
});

// @desc    Add completed topic
// @route   POST /api/placement/topic
// @access  Private
const addTopic = asyncHandler(async (req, res) => {
  const { topic } = req.body;

  if (!topic) {
    res.status(400);
    throw new Error('Please add a topic');
  }

  const placement = await Placement.findOne({ user: req.user.id });
  if (!placement) {
    res.status(404);
    throw new Error('Placement data not found');
  }

  placement.topicsCompleted.push({ topic });
  updateStreak(placement);

  await placement.save();
  res.status(201).json(placement);
});

// @desc    Increment Mock Interviews
// @route   PUT /api/placement/mock
// @access  Private
const incrementMock = asyncHandler(async (req, res) => {
  const placement = await Placement.findOne({ user: req.user.id });
  if (!placement) {
    res.status(404);
    throw new Error('Placement data not found');
  }

  placement.mockInterviews += 1;
  updateStreak(placement);

  await placement.save();
  res.status(200).json(placement);
});

// @desc    Add Company
// @route   POST /api/placement/company
// @access  Private
const addCompany = asyncHandler(async (req, res) => {
  const { name, role, status } = req.body;

  if (!name || !role) {
    res.status(400);
    throw new Error('Please add company name and role');
  }

  const placement = await Placement.findOne({ user: req.user.id });
  if (!placement) {
    res.status(404);
    throw new Error('Placement data not found');
  }

  placement.companiesPreparing.push({ name, role, status: status || 'Preparing' });
  updateStreak(placement);

  await placement.save();
  res.status(201).json(placement);
});

// @desc    Update Company Status
// @route   PUT /api/placement/company/:id
// @access  Private
const updateCompanyStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  const placement = await Placement.findOne({ user: req.user.id });
  if (!placement) {
    res.status(404);
    throw new Error('Placement data not found');
  }

  const company = placement.companiesPreparing.id(id);
  if (!company) {
    res.status(404);
    throw new Error('Company not found');
  }

  company.status = status;
  updateStreak(placement);

  await placement.save();
  res.status(200).json(placement);
});


// @desc    Delete Company or Topic
// @route   DELETE /api/placement/:type/:id
// @access  Private
const deletePlacementItem = asyncHandler(async (req, res) => {
  const { type, id } = req.params;

  const placement = await Placement.findOne({ user: req.user.id });
  if (!placement) {
    res.status(404);
    throw new Error('Placement data not found');
  }

  if (type === 'company') {
    placement.companiesPreparing = placement.companiesPreparing.filter((item) => item._id.toString() !== id);
  } else if (type === 'topic') {
    placement.topicsCompleted = placement.topicsCompleted.filter((item) => item._id.toString() !== id);
  } else {
    res.status(400);
    throw new Error('Invalid type');
  }

  await placement.save();
  res.status(200).json(placement);
});

export {
  getPlacement,
  incrementDSA,
  addTopic,
  incrementMock,
  addCompany,
  updateCompanyStatus,
  deletePlacementItem
};
