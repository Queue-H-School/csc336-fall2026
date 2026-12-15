import {Bar} from 'react-chartjs-2';

function Chart({tvmazeData, userData}) {

    const options = {
        responsive: true,
        plugins: {}
    }

    function collateBySeason(data) {
        // this is definitely not the best way to collate by season
        let seasons = Array(20).map(x => []); // i think lwt has like 14 seasons?
        data.forEach(e => {
            let s = e.season;
            seasons[s].push(e.rating);
        });
        return seasons;
    }

    return (
        <>
            <Bar options={options} data={collateBySeason(tvmazeData)}/>
            <Bar options={options} data={collateBySeason(userData)}/>
        </>
    );
}

export default Chart;