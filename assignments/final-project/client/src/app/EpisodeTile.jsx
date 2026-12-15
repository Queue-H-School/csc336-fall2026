import {useState, useEffect, useContext} from "react";
import Rating from './Rating.jsx'

let dateFormat = new Intl.DateTimeFormat('en-GB', {year: 'numeric', month: 'long', day: 'numeric'});

function EpisodeTile({episode, user}) {

    async function saveRating(rating) {
        rating = await rating; // not 100% sure why I have to await this--took me forever to figure out but
        let u = await fetch(`/api/lwt-users/${user.name}/${episode.ep_id}`, {
            method: "POST",
            body: JSON.stringify({
                rating: rating,
                airdate: episode.airdate,
                season: episode.season,
                number: episode.number
            }),
            headers: {
                "Content-Type": "application/json"
            }
        });
        return await u.json();
    }

    // if user has already rated the episode, then it will show up in the placeholder
    // question marks keep the statement null-safe
    let userRating = user?.episodes_ranked?.filter(ep => Number(ep.ep_id) === episode.ep_id);
    if (!userRating || userRating.length === 0) {
        userRating = "";
    } else {
        userRating = userRating[0].rating;
    }

    return (
        <>
            <div id={`${episode.id}Div`} className="episodeDiv">

                <h3>{`S${episode.season}E${episode.number}: ${episode.title}`}</h3>
                <p className="redText">{dateFormat.format(episode.airdate)}</p>
                <img className="episodeImg" src={episode.image} alt="Episode thumbnail"/>
                <p>{episode.summary}</p>

                <p>{`TV Maze Rating: ${episode.rating}/10`}</p>

                <Rating submitRating={saveRating}
                    // the ?. returns undefined if the reference is null
                    // ?? returns (in this case) "" if the whole statement returns undef
                        userRating={userRating}></Rating>
            </div>
        </>
    );
}

export default EpisodeTile;