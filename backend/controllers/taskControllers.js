const Task = require('../models/Task');

exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ userId: req.user }).sort({ createdAt: -1 });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({
            message: 'Server error'
        });
    }
};


exports.createTask = async (req, res) => {
    const { title, description, status, dueDate } = req.body;
    try {
        const newTask = new Task({
            title, description, status, dueDate, userId: req.user
        });
        const task = await newTask.save();
        res.status(201).json(task);
    }
    catch (err) {
        res.status(500).json({
            message: 'Server error'
        });
    }
};

exports.updateTask = async (req, res) => {

    let task = await Task.findById(req.params.id);
    try {
        task = await Task.findByIdAndUpdate(req.params.id, req.body,
            {
                new: true
            });
        res.json({
            message: 'Task updated successfully',
            task
        });
    }
    catch (err) {
        res.status(500).json({
            message: 'Server error'
        });
    }
};

exports.deleteTask = async (req, res) => {

    const task = await Task.findById(req.params.id);

    try {
        await task.deleteOne();
        res.json({
            message: 'Task removed successfully'
        });
    }
    catch (err) {
        res.status(500).json({
            message: 'Server error'
        });
    }
};