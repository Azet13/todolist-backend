var express = require('express');
var router = express.Router();

let goals   = [
  { id: 1, title: 'Goal 1', description: 'Description for Goal 1', dueDate: '2024-07-01' },
  { id: 2, title: 'Goal 2', description: 'Description for Goal 2', dueDate: '2024-07-02' },
  { id: 3, title: 'Goal 3', description: 'Description for Goal 3', dueDate: '2024-07-03' }
];

router.get('/getGoals', (req, res) => {
  res.json(goals);
}   );

router.post('/addGoal', (req, res) => {
  const { title, description, dueDate } = req.body;
  const newGoal = { id: goals.length + 1, title, description, dueDate };
  goals.push(newGoal);
  res.json(newGoal);
});

router.delete('/removeGoal/:id', (req, res) => {
  const { id } = req.params;
  goals = goals.filter(goal => goal.id !== parseInt(id));
  res.json({ message: 'Goal with id ${id} deleted' });
}); 


module.exports = router;