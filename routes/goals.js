var express = require('express');
var router = express.Router();
var goalSchema = require('../models/goal');

let goals   = [
  { id: 1, title: 'Goal 1', description: 'Description for Goal 1', dueDate: '2024-07-01' },
  { id: 2, title: 'Goal 2', description: 'Description for Goal 2', dueDate: '2024-07-02' },
  { id: 3, title: 'Goal 3', description: 'Description for Goal 3', dueDate: '2024-07-03' }
];

router.get('/getGoals', async (req, res, next) => {
    let response = await goalSchema.find({});
  res.status(200).json(response);
}   );

/*router.post('/addGoal', (req, res) => {
  const { title, description, dueDate } = req.body;
    if  (title && description && dueDate) {
    const newGoal = { id: goals.length + 1, title, description, dueDate };
        goals.push(newGoal);
        res.status(200).json(newGoal);
  } else {
    res.status(400).json({ message: 'Missing required fields' });
  }

  
});*/

router.post('/addGoal', async (req, res) => {
  let goal = new goalSchema(req.body);
  try {
    let response = await goal.save();
    res.status(200).json(response);
  } catch (error) {
    res.status(400).json({ message: 'Error saving goal' });
  }
});


/*router.delete('/removeGoal/:id', (req, res) => {
    if  (req.params.id && !isNaN(req.params.id)) {
    const { id } = req.params;
  goals = goals.filter(goal => goal.id !== parseInt(id));
  res.status(200).json({ message: 'Goal with id ${id} deleted' });
  } else {
    res.status(400).json({ message: 'Missing required fields' });
  }
  
}); */

router.delete('/removeGoal/:id', async (req, res) => {  
    try {   
    let response = await goalSchema.findByIdAndDelete(req.params.id);
    if (response) {
      res.status(200).json({ message: `Goal with id ${req.params.id} deleted` });       
    } else {
        res.status(404).json({ message: 'Goal not found' });
    }
  } catch (error) {
    res.status(400).json({ message: 'Error deleting goal' });
  } 
});


module.exports = router;