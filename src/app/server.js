const express = require('express');
const routes = require('../routes/index.routes');

const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(routes);

app.set('port', process.env.PORT || 3000);

module.exports = app;