const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;
const API_KEY = 'a6ebb87caa675ae0eccda9df4a3fd24f';

app.use(cors());
app.use(express.static('.'));

app.get('/api/weather/:location', async (req, res) => {
    try {
        const location = req.params.location;
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}&units=metric`);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch weather data' });
    }
});

app.get('/api/forecast/:location', async (req, res) => {
    try {
        const location = req.params.location;
        const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${location}&appid=${API_KEY}&units=metric`);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch forecast data' });
    }
});

app.get('/api/weather-coords/:lat/:lon', async (req, res) => {
    try {
        const { lat, lon } = req.params;
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch weather data' });
    }
});

app.get('/api/forecast-coords/:lat/:lon', async (req, res) => {
    try {
        const { lat, lon } = req.params;
        const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch forecast data' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});