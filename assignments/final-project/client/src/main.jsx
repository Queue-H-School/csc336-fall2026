import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {useState} from "react";

import App from './app/App.jsx'
import Stats from './stats/Stats.jsx'
import Nav from './Nav.jsx'
import {BrowserRouter, Route, Routes} from "react-router";

function Main() {
    const [user, setUser] = useState({});

    return (
        <BrowserRouter>
            <Nav></Nav>

            <Routes>
                <Route path="/stats" element={<Stats name={user}/>}/>
                <Route path="/" element={<App userChanged={setUser}/>}/>
            </Routes>
        </BrowserRouter>
    );
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Main/>
    </StrictMode>,
)
