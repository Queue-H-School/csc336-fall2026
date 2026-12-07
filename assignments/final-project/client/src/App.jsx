import {useState} from 'react'
import {useEffect} from 'react'

function App() {
    const [episodes, setEpisodes] = useState([]);

    useEffect(() => {
        loadEpisodes();
    }, []);

    async function loadEpisodes() {
        let res = await fetch("/lwt-episodes");
        let episodes = await res.json();
        console.log(episodes);
        setEpisodes(episodes);
    }


    function getSubtitle(name) {
        if (name.indexOf(',') !== -1) {
            let title = name.substring(0, name.indexOf(','));
            let subtitle = name.substring(name.indexOf(',') + 2);
            subtitle = subtitle.replace(",", " and")
            subtitle = subtitle.substring(0, 1).toUpperCase() + subtitle.substring(1);
            return [title, subtitle];
        }
        return [name]
    }


    return (
        <>
            {episodes.map(e => (<div class="episodeDiv">
                <h3>{getSubtitle(e.name)[0]}</h3>
                <p>{getSubtitle(e.name)[1]}</p>
                <p>{e.summary ? e.summary.substring(3, e.summary.length - 4) : ""}</p>
                <p>{e.airdate}</p>
                <p>{e.rating.average}</p>
            </div>))}
        </>
    );
}

export default App;