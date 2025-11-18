import express from 'express';
import { config } from 'dotenv';
config();

import { connectDB } from './config/db.js';
import categoryRouter from './router/category.route.js';

const app = express();
const PORT = Number(process.env.PORT);

app.use(express.json());

await connectDB();

app.use('/category', categoryRouter);

app.listen(console.log(`server running `,PORT));
