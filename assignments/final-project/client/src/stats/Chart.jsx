import {useEffect, useState} from "react";
import {Bar} from 'react-chartjs-2';
import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

// Register the required Chart.js modules
ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

function Chart({tvMazeData, userData}) {

    const options = {
        responsive: true,
        plugins: {}
    }

    function getChartData(data, label) {
        let chartData = {
            labels: ["Season 1", "Season 2", "Season 3", "Season 4", "Season 5", "Season 6", "Season 7", "Season 8", "Season 9", "Season 10", "Season 11", "Season 12", "Season 13"],
            datasets: [{
                label: label,
                data: []
            }],
        }

        if (data) {
            // this is definitely not the best way to collate by season
            let seasons = Array.from({length: 13}, () => []);
            data.forEach(e => {
                let seasonNum = Number(e.season) - 1;
                seasons[seasonNum].push(e.rating);
            });

            // get the average
            seasons.forEach(season => {
                let sum = 0;
                season.forEach((rating) => {
                    sum += Number(rating); // Accumulate sum
                });
                chartData.datasets[0].data.push((sum / season.length));
            });
        }

        return chartData;
    }

    return (
        <>
            <Bar options={options} data={getChartData(tvMazeData, "TV Maze Ratings by Season")}/>
            <Bar options={options} data={getChartData(userData, "Your Ratings by Season")}/>
        </>
    );
}

export default Chart;