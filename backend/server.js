import express from 'express';
import cors from 'cors';
import authRouter from './router/authRoute.js';
import feedbackRouter from './router/feedbackRoute.js';
import adminRouter from './router/adminRoute.js';

const app = express();
const PORT = 5000;


app.use(cors());
app.use(express.json());


app.get('/health', (req, res) => {
  res.send('Server is running');
});


app.use('/api/auth', authRouter);
app.use('/api/feedback', feedbackRouter);
app.use('/api/admin', adminRouter);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});