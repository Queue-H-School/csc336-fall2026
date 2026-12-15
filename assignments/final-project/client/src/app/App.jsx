import {useEffect, useState} from 'react'
import {useNavigate} from "react-router";
import EpisodeTile from './EpisodeTile.jsx'
import Header from './Header.jsx'
import User from "./User.jsx";
import FilterEpisodes from './FilterEpisodes.jsx'

import '@fontsource-variable/nunito';
import "../App.css"


function App() {
    const [episodes, setEpisodes] = useState([]);
    const [user, setUser] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        loadEpisodes();
    }, []);

    async function loadEpisodes() {
        let res = await fetch("/api/lwt-episodes");
        let epArr = await res.json();
        epArr = epArr.sort((a, b) => b.rating - a.rating);
        setEpisodes(epArr);
    }

    async function loadUser(name) {
        let res = await fetch("/api/lwt-users/" + name, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            }
        });
        setUser(await res.json());
        navigate(`/ratings/${name}`);
    }

    async function loadSeasons() {
        /* let res = await fetch("/api/lwt-seasons");
        let seasons = await res.json();
        return (seasons.map(s => `Season ${s.number}`));*/
        return;
    }

    return (
        <>
            <Header/>
            <User submitName={loadUser} isLoggedIn={user !== ""} nameSubmitted={user?.name ?? ""}></User>
            <FilterEpisodes seasons={loadSeasons()}></FilterEpisodes>
            <div id="mainContentDiv">
                {episodes.map(e => (<EpisodeTile episode={e} user={user}></EpisodeTile>))}
            </div>
        </>
    )
}

export default App;