// App-level config: port, environment, app name

const express = require('express');

const engine = require('ejs-mate');

const app = express();

app.engine('ejs', engine);

app.set('view engine', 'ejs');

app.set('views', './views');

app.use(express.static('public'));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

module.exports = app;