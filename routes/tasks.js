var express = require('express');
var router = express.Router();

let tasks = [
  { id: 1, title: 'Task 1', description: 'Description for Task 1', dueDate: '2024-07-01' },
  { id: 2, title: 'Task 2', description: 'Description for Task 2', dueDate: '2024-07-02' },
  { id: 3, title: 'Task 3', description: 'Description for Task 3', dueDate: '2024-07-03' }
];

router.get('/getTasks', (req, res) => {
  res.json(tasks);
}   );

router.post('/addTask', (req, res) => {
  const { title, description, dueDate } = req.body;
  const newTask = { id: tasks.length + 1, title, description, dueDate };
  tasks.push(newTask);
  res.json(newTask);
});

router.delete('/removeTask/:id', (req, res) => {
  const { id } = req.params;
  tasks = tasks.filter(task => task.id !== parseInt(id));
  res.json({ message: `Task with id ${id} deleted` });
}); 


module.exports = router;