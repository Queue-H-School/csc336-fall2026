import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("public"))
app.use(express.json());

// An API route for React to call with fetch("/get/food").
app.get("/get/food", (req, res) => {
    let foods = ["pizza", "tacos", "ramen", "pancakes", "falafel"];
    let index = Math.floor(Math.random() * foods.length);

    let data = {name: foods[index]};
    res.json(data);
});

app.listen(port);
console.log(`Server started on port 3000`);