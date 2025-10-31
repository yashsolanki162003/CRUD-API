const Student = require('../models/student'); 
// Show all students 
exports.getAllStudents = async (req, res) => { 
const students = await Student.find(); 
res.render('index', { students }); 
}; 
// Show add student form 
exports.addStudentForm = (req, res) => { 
res.render('add'); 
}; 
// Add student 
exports.addStudent = async (req, res) => { 
const { name, email, age } = req.body; 
await Student.create({ name, email, age }); 
res.redirect('/'); 
}; 
// Show edit form 
exports.editStudentForm = async (req, res) => { 
const student = await Student.findById(req.params.id); 
res.render('edit', { student }); 
}; 
// Update student 
exports.updateStudent = async (req, res) => { 
const { name, email, age } = req.body; 
await Student.findByIdAndUpdate(req.params.id, { name, email, age }); 
res.redirect('/'); 
}; 
// Delete student 
exports.deleteStudent = async (req, res) => { 
await Student.findByIdAndDelete(req.params.id); 
res.redirect('/'); 
};
