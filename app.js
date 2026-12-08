const express = require('express');
const app = express();
const connectDB = require('./config/database');
const userSchema = require('./model/userModel');
const dotenv = require('dotenv');
dotenv.config();

// Middleware to parse JSON requests
app.use(express.json());
connectDB()

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.post('/users', async (req, res) => {
  
        const { name, email, password } = req.body; 

        const newUser =await userSchema.create({ name, email, password });

        res.status(201).json({ message: 'User created successfully', user: newUser });
})

app.get('/users', async (req, res) => {
    
        const users = await userSchema.find();

        res.status(200).json(users);
})
app.get('/users/:id', async (req, res) => {
    const { id } = req.params;
    const user = await userSchema.findById(id);
    res.status(200).json(user);
})
app.put('/users/:id', async (req, res) => {
    const { id } = req.params;
    const user = await userSchema.findByIdAndUpdate(id,req.body);
    res.status(200).json(user);
})
app.delete('/users/:id', async (req, res) => {
    const { id } = req.params;
    const user = await userSchema.findByIdAndDelete(id);
    res.status(200).json({
        message: 'User deleted successfully',
    });
})
// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});