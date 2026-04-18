import express from 'express';
// Importing CORS middleware to enable Cross-Origin Resource Sharing
import cors from 'cors';
// Importing routes for Stable Diffusion API from a separate file
import sdRoutes from './routes/stablediffusion.routes.js';

import dotenv from 'dotenv';

dotenv.config(); // Load environment variables from .env file

// Creating an instance of an Express application
const app = express();
const port = 8080;


app.use(cors());
app.use(express.json({}));

// Mounting the Stable Diffusion API routes under the '/api/v1/sdapi' path
app.use('/api/v1/sdapi', sdRoutes);


app.listen(port, '0.0.0.0', () => {
    console.log('Server listening on port 8080');
});