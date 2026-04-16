const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const authRoutes = require('./modules/auth/auth.routes');
const needRoutes = require('./modules/needs/need.routes');
const listRoutes = require('./modules/lists/list.routes');
const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API çalışıyor' });
});

app.use('/api/auth', authRoutes);
app.use('/api/needs', needRoutes);
app.use('/api/lists', listRoutes);

app.use(errorMiddleware);

module.exports = app;
