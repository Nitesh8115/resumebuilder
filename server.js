// import packages

const express = require("express");
const cors = require("cors");
const path = require("path");
// cfeate app
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// home route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "login.html"));
});
// port
const PORT = 3000;
// server start
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
