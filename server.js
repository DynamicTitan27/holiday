const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.static('public'));
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/UniversityHR');

const LeaveRequest = mongoose.model('LeaveRequest', new mongoose.Schema({
  facultyId: String,
  leaveType: String,
  startDate: String,
  endDate: String,
  reason: String,
  status: { type: String, default: 'Pending' }
}));

app.post('/apply-leave', async (req, res) => {
  await LeaveRequest.create(req.body);
  res.send('Success');
});

app.get('/leave-history', async (req, res) => {
  res.json(await LeaveRequest.find());
});

app.listen(3000, () => console.log('Server running on port 3000'));
