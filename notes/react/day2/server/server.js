import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("public"))
app.use(express.json());

let foods = [
    {name: "burrito", meal: "lunch"},
    {name: "smoothie", meal: "lunch"},
    {name: "pancake", meal: "dinner"},
    {name: "cheese", meal: "snack"},
    {name: "candy", meal: "dessert"}
]

let count = 0;

app.get("/foods", (req, res) => {
    let meal = req.query.meal;
    let matchingFoods = foods.filter(f => f.meal === meal);
    res.json(matchingFoods);
})

app.get("/count", (req, res) => {
    console.log("hello");
    count++;

    res.json(count)
})

app.listen(port);
console.log(`Server started on port 3000`);