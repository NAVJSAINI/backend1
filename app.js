const express = require("express");
const app = express();

app.get("/hello", (req, res) => {
    res.send("hello express");
});

app.get("/api/songs", (req, res) => {
    res.json({
        title: "punjabi songs",
        singer: "sidhu"
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});