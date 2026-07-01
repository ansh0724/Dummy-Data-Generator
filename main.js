const User = require('./models/user.model');
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const connectDB = require('./models/db')
const employe = require('./models/employe')
const app = express();
const port = 3000;

// Connect to MongoDB
connectDB();

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', async (req, res) => {
    res.render('index')
});
app.post('/generate', async (req, res) => {
    try{
        const randomEmp = employe.getRandomEmployee();
        if(!randomEmp){
            return res.status(400).json({ message: "All employees have been used." });
        } 
        const newEmployee = new User(randomEmp);
        await newEmployee.save();
        res.redirect('/');
    }catch(err){
        console.error(err);
        res.status(500).json({ message: "Internal Server Error" });
    }
})


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
    // console.log(employe.getRandomEmployee()); 
});