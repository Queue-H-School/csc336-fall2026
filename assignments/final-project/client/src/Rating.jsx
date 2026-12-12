import {useState, useEffect, useContext} from "react";
import {UserContext} from "./User.jsx";

function Rating({episode}) {
    const [rating, setRating] = useState(-1);
    const user = useContext(UserContext);


    async function submitRating(e) {
        loadRating()
    }

    async function loadRating() {
        console.log("context at rating:" + user)
        let userRating = document.getElementById(`${episode.id}RatingInput`).value;
        let res = await fetch(`lwt-users/${user.name}/${episode.id}`, {
            method: "POST",
            body: JSON.stringify({rating: userRating}),
            headers: {
                "Content-Type": "application/json"
            }
        });
        res = await res.json();
        setRating(res);
    }


    return (
        <>
            <div className="epRatingDiv inputDiv">
                <p>Your Rating:</p>
                <input type="number" id={`${episode.id}RatingInput`} className="userRatingInput" min="0" max="10"
                       placeholder={Math.floor(episode.rating)}></input>
                <p>out of 10</p>
                <button onClick={submitRating}>Submit</button>
            </div>
        </>
    );
}

export default Rating;