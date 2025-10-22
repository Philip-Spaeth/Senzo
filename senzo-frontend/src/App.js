import React, { useState } from "react";
import axios from "axios";

const port = 3000;

function App() {
  const [nodeId, setNodeId] = useState("ns=3;i=1004");
  const [value, setValue] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchValue = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`http://localhost:3001/api/value?nodeId=${encodeURIComponent(nodeId)}`);
      setValue(res.data.value);
    } catch (err) {
      setError("Fehler beim Abrufen des Werts");
      setValue(null);
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>SENZO OPC UA Dashboard</h2>
      <label>
        NodeId:&nbsp;
        <input
          value={nodeId}
          onChange={e => setNodeId(e.target.value)}
          style={{ width: 180 }}
        />
      </label>
      <button onClick={fetchValue} style={{ marginLeft: 10 }}>
        Wert abfragen
      </button>
      <div style={{ marginTop: 20 }}>
        {loading && <span>Lade...</span>}
        {error && <span style={{ color: "red" }}>{error}</span>}
        {value !== null && !loading && !error && (
          <div>
            <strong>Wert:</strong> {value}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
