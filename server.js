const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("frontend"));

const users = [
    {
        "id": 1,
        "name":"John Doe",
        "image":"john.png",
        "gender":"Male"
    },

    {
        "id": 2,
        "name":"Jane Doe",
        "image":"jane.png",
        "gender":"Female"
    }
]
var nextId = 3;

app.get("/api/users", function (req, res) {
    return res.status(200).json(users);
});

app.listen(port, function (){
    console.log("Server is running on port: http://localhost:" + port);
});

app.post("/api/users", function (req, res) {
    const newUser = {
        id: nextId++,
        name: req.query.name,
        image: req.query.image,
        gender: req.query.gender
    };
    users.push(newUser);
    return res.status(201).json(newUser);
});

app.get("/api/users/:id", function (req, res) {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (user) {
        return res.status(200).json(user);
    } else {
        return res.status(404).json({ error: "User not found" });
    }
});
