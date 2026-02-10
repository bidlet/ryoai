const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/chat', async (req, res) => {
  try {
    const response = await axios.post(
      'https://ryo.bidlet.app/api/ryo/chat',
      { message: req.body.message },
      {
        headers: {
          'Authorization': 'Bearer YOUR_RYO_KEY',
          'Content-Type': 'application/json'
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to contact Ryo API' });
  }
});

app.get('/', (req, res) => {
  res.send('Ryo backend running');
});

app.listen(3000, () => console.log('Server running'));
