import {useEffect, useState} from 'react'
import EpisodeTile from './EpisodeTile.jsx'
import Header from './Header.jsx'
import User from "./User.jsx";
import FilterEpisodes from './FilterEpisodes.jsx'

import '@fontsource-variable/nunito';
import "../App.css"


function App({userChanged}) {
    const [episodes, setEpisodes] = useState([]);
    const [user, setUser] = useState("");
    const [filter, setFilter] = useState(0);

    useEffect(() => {
        loadEpisodes();
    }, []);

    async function loadEpisodes() {
        let res = await fetch("/api/lwt-episodes");
        let epArr = await res.json();

        if (filter !== 0) {
            epArr = epArr.filter(e => Number(e.season) === Number(filter));
        }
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
        // pass user up to main.jsx
        userChanged(name);
    }

    async function saveFilter(filter) {
        setFilter(filter);
        await loadEpisodes();
    }

    return (
        <>
            <Header/>
            <User submitName={loadUser} isLoggedIn={user !== ""} nameSubmitted={user?.name ?? ""}></User>
            <FilterEpisodes submitFilter={saveFilter}></FilterEpisodes>
            <div id="mainContentDiv">
                {episodes.map(e => (<EpisodeTile episode={e} user={user}></EpisodeTile>))}
            </div>
        </>
    )
}

export default App;