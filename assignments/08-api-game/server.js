import express from "express";
import "dotenv/config"
import {MongoClient, ObjectId} from "mongodb";

const app = express();
const port = process.env.PORT || 3000;

const BASE_URL = "https://opentdb.com";

// initiate express
app.use(express.static("public"))
app.use(express.json());

// initiate mongo
let client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
console.log("Connected to MongoDB");

// init database
let database = client.db("csc336");
let scoreboard = database.collection("08-api-game");

async function getScoreboard() {
    let cursor = scoreboard.find({});
    return await cursor.toArray();
}

app.get("/categories", async (req, res) => {
    let categories = await fetch(BASE_URL + "/api_category.php");
    res.send(JSON.stringify(await categories.json()));
});

app.post("/questions", async (req, res) => {
    let topicID = req.body.id;
    let num = req.body.num;
    let difficulty = req.body.difficulty;

    let queryURL = BASE_URL + `/api.php?amount=${num}&category=${topicID}`;
    if (difficulty.length > 0) {
        queryURL += `&difficulty=${difficulty}`;
    }

    let question = await fetch(queryURL);
    res.send(JSON.stringify(await question.json()));
})

// create
app.post("/scoreboard", async (req, res) => {
    let newUser = {
        name: req.body.name,
        categoriesPlayed: [],
        numCorrect: 0,
        numIncorrect: 0,
        score: 0,
    };

    // add to db
    await scoreboard.insertOne(newUser);

    // return updated list
    let updatedScoreboard = await getScoreboard();
    res.json(updatedScoreboard);
});

// read
app.get("/scoreboard", async (req, res) => {
    // return updated list
    let updatedScoreboard = await getScoreboard();
    res.send(JSON.stringify(updatedScoreboard));
});

// update
app.put("/scoreboard/:name", async (req, res) => {

    let replacementUser = {
        name: req.body.name,
        categoriesPlayed: req.body.categoriesPlayed,
        numCorrect: req.body.numCorrect,
        numIncorrect: req.body.numIncorrect,
        score: req.body.score,
    };
    let filter = {name: req.body.name};

    // replace
    let result = await scoreboard.replaceOne(filter, replacementUser);

    // return updated list
    let updatedScoreboard = await getScoreboard();
    res.send(JSON.stringify(updatedScoreboard));
});

// no need for delete

// start
app.listen(port, () => {
    console.log("Express server started on port", port);
});