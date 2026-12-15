# Rating Last Week Tonight

[Check it out here!](https://rating-last-week-tonight.onrender.com)

For my "Going Deeper" I used react-router and chart.js. I wanted to add more charts, but ran out of time :(. I wass
planning to add a pie-chart of the seasons the user had ranked and a two line graph comparing the user's ranking to the
TV Maze ones on an episode by episode basis. Using react-router was interesting because made me really think in detail
about my component tree and how I wanted the application to be set up.

Note: All the functionality works correctly (...I hope!). Because react doesn't update until the re-render, the things
in state don't update right. I never figured out the programmatic work-around, so sometimes you have to do things twice.
Specifically, when you "make a new user", the rating won't save immediately, best to refresh and "log back in".
Similarly, the episode filtering works best when you go back and click on it again. :/