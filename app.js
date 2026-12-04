
const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send(`
        <h1>Hello from Node.js!</h1>
        <h2>My First Node.js Project</h2>
        <p>Deployed using GitHub Actions and AWS EC2.</p>
    `);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
