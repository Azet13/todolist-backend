const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({ 
    title: { type: String, required: true },    
    description: { type: String, required: true },
    dueDate: { type: Date, required: true }
}, { timestamps: true });


module.exports = mongoose.model('Goal', goalSchema);