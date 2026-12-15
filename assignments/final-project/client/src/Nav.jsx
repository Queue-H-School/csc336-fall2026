import {NavLink} from "react-router";

function Nav() {

    return (
        <>
            <nav>
                <NavLink to="/ratings/:user" end>Home</NavLink>
                <NavLink to="/stats/:user" end>Stats</NavLink>
            </nav>
        </>
    );
}

export default Nav;