import express from "express";
import axios from "axios";
import Bytez from 'bytez.js';



const router = express.Router();


router.post('/', async (req, res) => {
  try {
    const { prompt } = req.body; // Get the prompt from the request body
    const sdk = new Bytez(process.env.API_KEY);

    const model = sdk.model('stabilityai/stable-diffusion-xl-base-1.0');

    // send to the model
    const { error, output } = await model.run(prompt);

    // observe the output
    console.log({ error, output });

    // Send the response from the external API back to the frontend
    res.json({
      photo: output,
    });
  } catch (error) {
    // Handle any errors that occur during the request
    console.error('Error:', error);
    res.status(500).json({ error: 'An error occurred while processing your request.' });
  }
});


export default router;
