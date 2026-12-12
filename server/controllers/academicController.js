import asyncHandler from 'express-async-handler';
import Academic from '../models/Academic.js';

// @desc    Get academic data
// @route   GET /api/academic
// @access  Private
const getAcademic = asyncHandler(async (req, res) => {
    const academic = await Academic.findOne({ user: req.user.id });
    if (!academic) {
        res.status(404);
        throw new Error('Academic data not found');
    }
    res.status(200).json(academic);
});

// @desc    Add Daily Log
// @route   POST /api/academic/dailylog
// @access  Private
const addDailyLog = asyncHandler(async (req, res) => {
    const { subject, topicsLearned, topicsToLearn } = req.body;

    if (!subject || !topicsLearned || !topicsToLearn) {
        res.status(400);
        throw new Error('Please add subject, topicsLearned, and topicsToLearn');
    }

    const academic = await Academic.findOne({ user: req.user.id });
    if (!academic) {
        res.status(404);
        throw new Error('Academic data not found');
    }

    academic.dailyLogs.push({
        subject,
        topicsLearned,
        topicsToLearn,
        date: new Date(),
    });

    await academic.save();
    res.status(201).json(academic);
});

// @desc    Toggle Daily Log Completion
// @route   PUT /api/academic/dailylog/:id
// @access  Private
const toggleDailyLog = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const academic = await Academic.findOne({ user: req.user.id });
    if (!academic) {
        res.status(404);
        throw new Error('Academic data not found');
    }

    const log = academic.dailyLogs.id(id);
    if (!log) {
        res.status(404);
        throw new Error('Daily log not found');
    }

    log.isCompleted = !log.isCompleted;

    await academic.save();
    res.status(200).json(academic);
});

// @desc    Add Event
// @route   POST /api/academic/event
// @access  Private
const addEvent = asyncHandler(async (req, res) => {
    const { title, type, description, date } = req.body;

    if (!title || !type || !date) {
        res.status(400);
        throw new Error('Please add title, type, and date');
    }

    const academic = await Academic.findOne({ user: req.user.id });
    if (!academic) {
        res.status(404);
        throw new Error('Academic data not found');
    }

    academic.events.push({ title, type, description, date });
    await academic.save();

    res.status(201).json(academic);
});

// @desc    Add assignment
// @route   POST /api/academic/assignment
// @access  Private
const addAssignment = asyncHandler(async (req, res) => {
    const { title, subject, dueDate } = req.body;

    if (!title || !subject || !dueDate) {
        res.status(400);
        throw new Error('Please add title, subject, and dueDate');
    }

    const academic = await Academic.findOne({ user: req.user.id });
    if (!academic) {
        res.status(404);
        throw new Error('Academic data not found');
    }

    academic.assignments.push({ title, subject, dueDate });
    await academic.save();

    res.status(201).json(academic);
});

// @desc    Toggle assignment completion
// @route   PUT /api/academic/assignment/:id
// @access  Private
const toggleAssignment = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const academic = await Academic.findOne({ user: req.user.id });
    if (!academic) {
        res.status(404);
        throw new Error('Academic data not found');
    }

    const assignment = academic.assignments.id(id);
    if (!assignment) {
        res.status(404);
        throw new Error('Assignment not found');
    }

    assignment.isCompleted = !assignment.isCompleted;
    await academic.save();

    res.status(200).json(academic);
});

// @desc    Update semester goal
// @route   PUT /api/academic/goal
// @access  Private
const updateSemesterGoal = asyncHandler(async (req, res) => {
    const { semesterGoal } = req.body;

    const academic = await Academic.findOne({ user: req.user.id });
    if (!academic) {
        res.status(404);
        throw new Error('Academic data not found');
    }

    academic.semesterGoal = semesterGoal;
    await academic.save();

    res.status(200).json(academic);
});

// @desc    Add subject
// @route   POST /api/academic/subject
// @access  Private
const addSubject = asyncHandler(async (req, res) => {
    const { name, attendedClasses, totalClasses, color } = req.body;

    if (!name) {
        res.status(400);
        throw new Error('Please add a subject name');
    }

    const academic = await Academic.findOne({ user: req.user.id });
    if (!academic) {
        res.status(404);
        throw new Error('Academic data not found');
    }

    academic.subjects.push({
        name,
        attendedClasses: attendedClasses || 0,
        totalClasses: totalClasses || 0,
        color: color || 'bg-blue-500',
    });

    await academic.save();
    res.status(201).json(academic);
});

// @desc    Update subject attendance
// @route   PUT /api/academic/subject/:id
// @access  Private
const updateSubjectAttendance = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { attendedClasses, totalClasses } = req.body;

    const academic = await Academic.findOne({ user: req.user.id });
    if (!academic) {
        res.status(404);
        throw new Error('Academic data not found');
    }

    const subject = academic.subjects.id(id);
    if (!subject) {
        res.status(404);
        throw new Error('Subject not found');
    }

    if (attendedClasses !== undefined) subject.attendedClasses = attendedClasses;
    if (totalClasses !== undefined) subject.totalClasses = totalClasses;

    await academic.save();
    res.status(200).json(academic);
});

// @desc    Delete log, event, or assignment
// @route   DELETE /api/academic/:type/:id
// @access  Private
const deleteAcademicItem = asyncHandler(async (req, res) => {
    const { type, id } = req.params;

    const academic = await Academic.findOne({ user: req.user.id });
    if (!academic) {
        res.status(404);
        throw new Error('Academic data not found');
    }

    if (type === 'dailylog') {
        academic.dailyLogs = academic.dailyLogs.filter((item) => item._id.toString() !== id);
    } else if (type === 'event') {
        academic.events = academic.events.filter((item) => item._id.toString() !== id);
    } else if (type === 'assignment') {
        academic.assignments = academic.assignments.filter((item) => item._id.toString() !== id);
    } else if (type === 'subject') {
        academic.subjects = academic.subjects.filter((item) => item._id.toString() !== id);
    } else {
        res.status(400);
        throw new Error('Invalid type');
    }

    await academic.save();
    res.status(200).json(academic);
});

export {
    getAcademic,
    addDailyLog,
    toggleDailyLog,
    addEvent,
    addAssignment,
    toggleAssignment,
    updateSemesterGoal,
    addSubject,
    updateSubjectAttendance,
    deleteAcademicItem,
};
