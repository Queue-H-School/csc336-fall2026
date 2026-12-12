import "dotenv/config"
import {MongoClient} from "mongodb";
import fs from "fs";

const LWT_ID = "263"; // tvmaze show id
const DATAFILE = "./updated-tvmaze-data.json";

// initiate mongo
let client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
console.log("Connected to MongoDB");

// init database
let database = client.db("csc336");
let lwt_rankings = database.collection("lwt-rankings");

// helper method to parse title/subtile from episode name
function getTitleSubtitle(name) {
    if (name.indexOf(',') !== -1) {
        let title = name.substring(0, name.indexOf(','));
        let subtitle = name.substring(name.indexOf(',') + 2);
        subtitle = subtitle.replace(",", " and")
        subtitle = subtitle.substring(0, 1).toUpperCase() + subtitle.substring(1);
        return [title, subtitle];
    }
    return [name]
}

async function addEpisodeData(episodeArray) {
    for (let e of episodeArray) {
        let titleSubtitle = getTitleSubtitle(e.name);
        let ep = {
            ep_id: Number(e.id),
            season: Number(e.season),
            number: Number(e.number),
            image: e.image.original,
            title: titleSubtitle[0],
            subtitle: titleSubtitle[1],
            summary: e.summary ? e.summary.substring(3, e.summary.length - 4) : "",
            airdate: Date.parse(e.airdate),
            type: e.type,
            rating: Number(e.rating.average),
        }
        // add to db
        await lwt_rankings.insertOne(ep)
    }
}

// read from file if possible, else get from tvmaze
async function getEpisodes() {
    let episodes;
    if (fs.existsSync(DATAFILE)) {
        console.log(`Fetching data from \"${DATAFILE}\"...\n`);
        episodes = fs.readFileSync(DATAFILE);

    } else {
        console.log("Fetching data from TV Maze...\n");
        episodes = await fetch(`https://api.tvmaze.com/shows/${LWT_ID}/episodes`);
        episodes = await episodes.json();
    }

    await addEpisodeData(episodes);
    console.log("Data added to MongoDB")
    process.exit(0);
}

// i did manually update some of the data, so use this instead
async function copyEpisodeData() {
    console.log("Fetching data from MonogoDB...\n");

    // download episode data from db
    let cursor = lwt_rankings.find({});
    let episodes = await cursor.toArray();

    fs.writeFileSync(DATAFILE, JSON.stringify(episodes));

    console.log(`Data was successfully copied to \"${DATAFILE}\"`);
    process.exit(0);
}

// await getEpisodes();
//await copyEpisodeData();
process.exit(0);


