const express = require('express'); 
const mongoose = require('mongoose'); 
const bodyParser = require('body-parser'); 
const studentRoutes = require('./routes/studentRoutes'); 
const app = express(); 
// MongoDB Connection 
mongoose.connect('mongodb://127.0.0.1:27017/studentsDB', { 
useNewUrlParser: true, 
useUnifiedTopology: true 
}).then(() => console.log('MongoDB connected')) 
.catch(err => console.log(err)); 
// Middlewares 
app.use(bodyParser.urlencoded({ extended: true })); 
app.use(express.static('public')); 
app.set('view engine', 'ejs'); 
// Routes 
app.use('/', studentRoutes); 
// Server 
const PORT = 3000; 
app.listen(PORT, () => { 
console.log(`Server running at http://localhost:${PORT}`); 
}); 
