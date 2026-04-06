import express from 'express';
import connectDB from './dbconfig/db.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import env from 'dotenv';
env.config()


import todoRoute from './routes/todoRoutes/todoRoutes.js'

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(cors())

connectDB();
const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
    console.log('hey boss how are you');
    res.send('API is working 🚀');
});

app.use('/v1', todoRoute)

app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`);
});