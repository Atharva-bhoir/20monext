import express from 'express';
import cors from 'cors';
import sdRoutes from './routes/stablediffusion.routes.js';

import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = 8080;


app.use(cors());
app.use(express.json({}));

// Mounting the Stable Diffusion API routes under the '/api/v1/sdapi' path
app.use('/api/v1/sdapi', sdRoutes);


app.listen(port, '0.0.0.0', () => {
    console.log('Server listening on port 8080');
});