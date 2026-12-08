const express = require('express');
const app = express();
//Middeware
//Middelware is a function that has access to the request object (req), the response object (res), and the next middleware function in the application’s request-response cycle. The next middleware function is commonly denoted by a variable named next. 
//Middleware functions can perform the following tasks:
//we have to use next() function to pass the control to the next middleware function. If we do not call next() function, the request will be left hanging and the client will not receive a response.
//It have three parameters: req, res, next
//Execute any code.
//Make changes to the request and the response objects.
//End the request-response cycle.
//Call the next middleware function in the stack.   
//Types of Middleware
//Application-level middleware
//Router-level middleware
//Error-handling middleware
//Built-in middleware
//Third-party middleware



//Application level middleware
app.use((req, res, next) => {
    console.log("middleware 1")
    next()
})

let mid2=(req, res, next) => {
    console.log("middleware 2")
    next()
}

app.get('/',  (req, res) => {
    res.send('Home page');
})


//Route level middleware
app.get('/about', mid2, (req, res) => {
    res.send('About Page');
})


app.listen(3000, () => {
    console.log('Server is running on port 3000');
})