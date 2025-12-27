const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.redirect('http://localhost:3001');
});

app.get('/tool', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'tool.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'about.html'));
});

app.use((req, res, next) => {
    res.status(404).send('Sorry, that page does not exist!');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});