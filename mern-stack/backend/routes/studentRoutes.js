const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// 1. CREATE: Add a new student
router.post('/add', async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.status(201).send('Student Added Successfully');
    } catch (err) {
        res.status(400).send(err.message);
    }
});

// 2. READ: Get all students
router.get('/view', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// 3. UPDATE: Update student details by ID
router.put('/update/:id', async (req, res) => {
    try {
        await Student.findByIdAndUpdate(req.params.id, req.body);
        res.send('Student Updated Successfully');
    } catch (err) {
        res.status(400).send(err.message);
    }
});

// 4. DELETE: Remove a student by ID
router.delete('/delete/:id', async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.send('Student Deleted Successfully');
    } catch (err) {
        res.status(400).send(err.message);
    }
});

module.exports = router;