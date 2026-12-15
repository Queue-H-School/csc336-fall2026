import Chart from "./Chart.jsx";
import {useState, useEffect} from "react";

function Stats({name}) {
    const [tvMazeData, setTvMazeData] = useState();
    const [userData, setUserData] = useState();

    useEffect(() => {
        getTvMazeData();
        getUserData();
    }, []);

    async function getTvMazeData() {
        let data = await fetch("/api/lwt-episodes");
        data = await data.json();
        console.log("tv maze", data)
        setTvMazeData(data);
    }

    async function getUserData() {
        let data = await fetch("/api/lwt-users/" + name);
        data = await data.json();
        console.log("user data", data);
        setUserData(data.episodes_ranked);
    }

    return (
        <>
            <p>{name}'s Last Week Tonight Ratings</p>
            <Chart tvMazeData={tvMazeData} userData={userData}></Chart>
        </>
    );
}

export default Stats;