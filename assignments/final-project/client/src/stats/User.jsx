import Chart from "./Chart.jsx";

function User({name}) {

    async function getTvMazeData() {
        let data = await fetch("/api/lwt-episodes");
        return await data.json();
    }

    async function getUserData() {
        let data = await fetch("/api/lwt-episodes");
        return await data.json();
    }

    return (
        <>
            <p>{name}'s Last Week Tonight Ratings</p>
            <Chart tvMazeData={getTvMazeData()} userData={getUserData()}></Chart>
        </>
    );
}

export default User;