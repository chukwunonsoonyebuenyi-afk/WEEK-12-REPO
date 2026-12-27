
require('dotenv').config();

const validateEnv = require('./config/env');
validateEnv();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/connectDB');

const requestLogger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

const articleRoutes = require('./routes/article.route');
const authRoutes = require('./routes/auth.routes');

const app = express();

// Global middleware
app.use(express.json());
app.use(cors());
app.use(requestLogger);

// Home route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to Emstar Blog API'
    });
});

// API routes
app.use('/api/articles', articleRoutes);
app.use('/api/auth', authRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// Error handler
app.use(errorHandler);

// Connect database and start server
const PORT = process.env.PORT;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is listening on port ${PORT}`);
        });

    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();
