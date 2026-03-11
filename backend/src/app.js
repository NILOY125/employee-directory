import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import employeeRoutes from "./routes/employee.routes.js";

import { errorHandler } from './middlewares/error.middleware.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API is running',
        environment: process.env.NODE_ENV || 'development',
        timestamp: new Date(),
    });
});

app.use("/api/employees", employeeRoutes);
app.use(errorHandler);

export default app;