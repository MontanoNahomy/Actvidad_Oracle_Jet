const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8080;

// Enable CORS
app.use(cors());
app.use(express.json());

// Helper function to parse .mock files
function parseMockFile(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    const parts = content.split('\n\n');
    if (parts.length >= 2) {
        // Skip the HTTP headers and return just the JSON body
        const jsonBody = parts.slice(1).join('\n\n');
        return JSON.parse(jsonBody);
    }
    return null;
}

// GET /tickets
app.get('/tickets', (req, res) => {
    const data = parseMockFile(path.join(__dirname, 'mocks/tickets/GET.mock'));
    res.json(data);
});

// POST /tickets
app.post('/tickets', (req, res) => {
    const data = parseMockFile(path.join(__dirname, 'mocks/tickets/POST.mock'));
    res.json(data);
});

// OPTIONS /tickets
app.options('/tickets', (req, res) => {
    res.status(200).end();
});

// PUT /tickets/:id
app.put('/tickets/:id', (req, res) => {
    const data = parseMockFile(path.join(__dirname, 'mocks/tickets/__/PUT.mock'));
    res.json(data);
});

// OPTIONS /tickets/:id
app.options('/tickets/:id', (req, res) => {
    res.status(200).end();
});

// GET /tickets/replies/:ticketId
app.get('/tickets/replies/:ticketId', (req, res) => {
    const ticketId = req.params.ticketId;
    const mockFilePath = path.join(__dirname, `mocks/tickets/replies/${ticketId}/GET.mock`);
    
    if (fs.existsSync(mockFilePath)) {
        const data = parseMockFile(mockFilePath);
        res.json(data);
    } else {
        const defaultData = parseMockFile(path.join(__dirname, 'mocks/tickets/replies/__/GET.mock'));
        res.json(defaultData);
    }
});

// POST /tickets/replies/:ticketId
app.post('/tickets/replies/:ticketId', (req, res) => {
    const data = parseMockFile(path.join(__dirname, 'mocks/tickets/replies/__/POST.mock'));
    res.json(data);
});

// OPTIONS /tickets/replies/:ticketId
app.options('/tickets/replies/:ticketId', (req, res) => {
    res.status(200).end();
});

// POST /tickets/upload/:ticketId
app.post('/tickets/upload/:ticketId', (req, res) => {
    const data = parseMockFile(path.join(__dirname, 'mocks/tickets/upload/__/POST.mock'));
    res.json(data);
});

// GET /representative-information/:id
app.get('/representative-information/:id', (req, res) => {
    const id = req.params.id;
    const mockFilePath = path.join(__dirname, `mocks/representative-information/${id}/GET.mock`);
    
    if (fs.existsSync(mockFilePath)) {
        const data = parseMockFile(mockFilePath);
        res.json(data);
    } else {
        res.status(404).json({ error: 'Representative not found' });
    }
});

app.listen(PORT, () => {
    console.log(`Mock API server running on http://localhost:${PORT}`);
});
