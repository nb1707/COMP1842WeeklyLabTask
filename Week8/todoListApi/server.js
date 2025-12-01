const express = require('express'),
    app = express(),
    port = process.env.PORT || 3000,
    mongoose = require('mongoose'),
    Task = require('./api/models/todoListModel'),
    bodyParser = require('body-parser');

mongoose.Promise = global.Promise;
mongoose.connect('mongodb+srv://userid:userid@fgwweb2.auoa1yg.mongodb.net/?retryWrites=true&w=majority&appName=FGWWeb2');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


const routes = require('./api/routes/todoListRoute');
routes(app);
app.listen(port);

console.log('Todo list RESTful API server started on: ' + port);