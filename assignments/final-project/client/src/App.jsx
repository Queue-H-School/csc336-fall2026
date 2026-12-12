import {useState, useEffect} from 'react'
import EpisodeList from './EpisodeTile.jsx'
import Header from './Header.jsx'

import '@fontsource-variable/nunito';
import "./App.css"


function App() {
    const [episodes, setEpisodes] = useState([]);

    useEffect(() => {
        loadEpisodes();
    }, []);

    async function loadEpisodes() {
        let res = await fetch("/lwt-episodes");
        let epArr = await res.json();
        epArr = epArr.sort((a, b) => b.rating - a.rating);
        setEpisodes(epArr);
    }

    return (
        <>
            <Header/>
            <div id="mainContentDiv">
                {episodes.map(e => (<EpisodeList episode={e}></EpisodeList>))}
            </div>
        </>
    )
}

export default App;