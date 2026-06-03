var express = require('express');
var router = express.Router();

let tasks = [
  { id: 1, title: 'Task 1', description: 'Description for Task 1', dueDate: '2024-07-01' },
  { id: 2, title: 'Task 2', description: 'Description for Task 2', dueDate: '2024-07-02' },
  { id: 3, title: 'Task 3', description: 'Description for Task 3', dueDate: '2024-07-03' }
];

router.get('/getTasks', async (req, res, next) => {
    let response = await taskSchema.find({});
  res.status(200).json(response);
}   );

/*router.post('/addTask', (req, res) => {
  const { title, description, dueDate } = req.body;
    if  (title && description && dueDate) {
    const newTask = { id: tasks.length + 1, title, description, dueDate };
        tasks.push(newTask);
        res.status(200).json(newTask);
  } else {
    res.status(400).json({ message: 'Missing required fields' });
  }
});*/

router.post('/addTask', async (req, res) => {
  let task = new taskSchema(req.body);
  try {
    let response = await task.save();
    res.status(200).json(response);
  } catch (error) {
    res.status(400).json({ message: 'Error saving task' });
  }
});

/*router.delete('/removeTask/:id', (req, res) => {
    if  (req.params.id && !isNaN(req.params.id)) {
    const { id } = req.params;
  tasks = tasks.filter(task => task.id !== parseInt(id));
  res.status(200).json({ message: 'Task  with id ${id} deleted' });
  } else {
    res.status(400).json({ message: 'Missing required fields' });
  }

});*/

router.delete('/removeTask/:id', async (req, res) => {  
    try {   
    let response = await taskSchema.findByIdAndDelete(req.params.id);
    if (response) {
      res.status(200).json({ message: `Task  with id ${req.params.id} deleted` });       
    } else {
        res.status(404).json({ message: 'Task not found' });
    }
  } catch (error) {
    res.status(400).json({ message: 'Error deleting task    ' });
  } 
});

module.exports = router;    