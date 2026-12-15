import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'

import App from './app/App.jsx'
import Stats from './stats/Stats.jsx'
import Nav from './Nav.jsx'
import {BrowserRouter, Route, Routes} from "react-router";

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <Nav></Nav>

            <Routes>
                <Route path="/stats" element={<Stats/>}>
                    <Route index element={<Stats/>}/>
                    <Route path=":user" element={<Stats/>}/>
                </Route>
                <Route path="/ratings" element={<App/>}>
                    <Route index element={<App/>}/>
                    <Route path=":user" element={<App/>}/>
                </Route>
                <Route path="/" element={<App/>}/>
            </Routes>
        </BrowserRouter>
    </StrictMode>,
)
