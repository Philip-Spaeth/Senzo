// app.js
const express = require("express");
const { readNodeValue } = require("./opcuaClient");

const app = express();
const port = 3001;
const cors = require('cors');
app.use(cors());

// API-Endpunkt: /api/value?nodeId=ns=3;i=1004
app.get("/api/value", async (req, res) => {
    const nodeId = req.query.nodeId;
    if (!nodeId) {
        return res.status(400).json({ error: "nodeId fehlt" });
    }
    try {
        const value = await readNodeValue(nodeId);
        res.json({ value });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(port, () => {
    console.log(`Senzo API läuft auf http://localhost:${port}`);
});
