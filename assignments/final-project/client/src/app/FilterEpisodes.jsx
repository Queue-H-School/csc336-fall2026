import {useRef} from "react";

function FilterEpisodes({submitFilter}) {
    // wanted to do this dynamically, but its just not worth it
    const seasons = ["All", "Season 1", "Season 2", "Season 3", "Season 4", "Season 5", "Season 6", "Season 7", "Season 8", "Season 9", "Season 10", "Season 11", "Season 12", "Season 13"];
    const filterRef = useRef(null);

    function getFilter(e) {
        return filterRef.current.selectedIndex;
    }

    return (
        <>
            <select ref={filterRef} name="filterEpisodes" id="filterEpisodes" onClick={() => submitFilter(getFilter())}>
                {seasons.map(s => (<option value={s}>{s}</option>))}
            </select>
        </>
    );
}

export default FilterEpisodes;