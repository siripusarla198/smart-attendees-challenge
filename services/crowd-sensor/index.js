const express = require('express');
const { PubSub } = require('@google-cloud/pubsub');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Use a mock PubSub for local development if real credentials are not provided
class MockPubSub {
  topic(name) {
    return {
      publishMessage: async (msg) => {
        console.log(`[Mock PubSub] Published to topic '${name}':`, JSON.stringify(msg));
      }
    };
  }
}

const pubsub = process.env.GOOGLE_APPLICATION_CREDENTIALS ? new PubSub() : new MockPubSub();

app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'crowd-sensor' });
});

app.post('/density', async (req, res) => {
  try {
    const { zoneId, count, timestamp } = req.body;
    
    // Validate payload
    if (!zoneId || count === undefined || !timestamp) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    await pubsub.topic('crowd-density').publishMessage({
      json: { zoneId, count, timestamp }
    });
    
    res.status(200).send({ status: 'ok' });
  } catch (error) {
    console.error('Error publishing message:', error);
    res.status(500).send({ error: 'Failed to publish message' });
  }
});

app.listen(PORT, () => {
  console.log(`Crowd Sensor Service is running on port ${PORT}`);
});
