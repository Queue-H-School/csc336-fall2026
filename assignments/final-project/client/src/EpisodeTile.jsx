import {useState, useEffect, useContext} from "react";
import Rating from './Rating.jsx'
import {UserContext} from "./User.jsx";

let dateFormat = new Intl.DateTimeFormat('en-GB', {year: 'numeric', month: 'long', day: 'numeric'});

function EpisodeTile({episode}) {
    const user = useContext(UserContext);

    return (
        <>
            <div id={`${episode.id}Div`} className="episodeDiv">

                <h3>{`S${episode.season}E${episode.number}: ${episode.title}`}</h3>
                <p className="redText">{dateFormat.format(episode.airdate)}</p>
                <img className="episodeImg" src={episode.image} alt="Episode thumbnail"/>
                <p>{episode.summary}</p>

                <p>{`TV Maze Rating: ${episode.rating}/10`}</p>

                <Rating user={user} episode={episode}></Rating>
            </div>
        </>
    );
}

export default EpisodeTile;