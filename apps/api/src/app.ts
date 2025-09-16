import express from 'express';
import { json } from 'body-parser';
import { setUserRoutes } from './routes/userRoutes';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(json());
app.use('/api/users', setUserRoutes());

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});