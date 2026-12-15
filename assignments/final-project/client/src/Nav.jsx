import {NavLink} from "react-router";

function Nav() {

    return (
        <>
            <nav>
                <NavLink className="navLink" to="/ratings" end>HOME</NavLink>
                <NavLink className="navLink" to="/stats" end>STATS</NavLink>
            </nav>
        </>
    );
}

export default Nav;