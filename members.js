const express = require('express');
const router = express.Router();
const Member = require('../models/Member');
const upload = require('../middleware/upload');

// GET /api/members - Get all members
router.get('/', async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.json(members);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/members/:id - Get single member
router.get('/:id', async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ message: 'Member not found' });
    }
    res.json(member);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST /api/members - Add new member
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const {
      name, roll, year, degree, email,
      project, hobbies, certificate, internship, aboutYourAim
    } = req.body;

    // Validation
    if (!name || !roll || !year || !degree) {
      return res.status(400).json({ message: 'Name, Roll Number, Year, and Degree are required.' });
    }

    const member = new Member({
      name,
      roll,
      year,
      degree,
      email,
      project,
      hobbies,
      certificate,
      internship,
      aboutYourAim,
      image: req.file ? req.file.filename : ''
    });

    await member.save();
    res.status(201).json({ message: 'Member added successfully!', member });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
