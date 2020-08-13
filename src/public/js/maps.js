let map;
const mapDiv = document.getElementById('map');
const geoSrc = `${window.location.origin}/maps/${mapDiv.dataset.map}?file=json`;
function initMap() {
    map = new google.maps.Map(document.getElementById('map'), {
        zoom: parseInt(mapDiv.dataset.zoom),
        center: {
            lat: parseFloat(mapDiv.dataset.lat),
            lng: parseFloat(mapDiv.dataset.lon)
        },
        mapTypeId: 'satellite'
    });

    map.data.loadGeoJson(geoSrc);

    map.data.setStyle({
        fillColor: 'red',
        strokeWeight: 1
    });

    map.data.addListener('click', function(event) {
        setData(event.feature);
    });

    function setData(data){
        console.log(data);
        let name = data.getProperty('Name');
        let plot = data.getProperty('PLOT NUMBER');
        let area = data.getProperty('AREA IN HECTARES');
        let shapeLength = data.getProperty('SHAPE_Length');
        let shapeArea = data.getProperty('SHAPE_Area');
        let heactares = data.getProperty('HECTARES');

        if(name.toLowerCase() == 'null') name = 'No owner';
        if(typeof(area) === 'number') area = area.toFixed(2);
        if(typeof(heactares) === 'number') heactares = heactares.toFixed(2);
        if(typeof(shapeArea) === 'number') shapeArea = shapeArea.toFixed(2);
        if(typeof(shapeLength) === 'number') shapeLength = shapeLength.toFixed(2);
        if(typeof(heactares) === 'number') shapeLength = heactares.toFixed(2);
        document.getElementById('plotOwner').innerHTML = name;
        document.getElementById('plotOwnerReport').innerHTML = name;
        document.getElementById('summaryPlot').innerHTML = plot;
        document.getElementById('summaryPlotReport').innerHTML = plot;
        document.getElementById('summaryArea').innerHTML = area;
        document.getElementById('summaryAreaReport').innerHTML = area;
        document.getElementById('shapeLength').innerHTML = shapeLength;
        document.getElementById('shapeArea').innerHTML = shapeArea;
        document.getElementById('heactares').innerHTML = heactares;
        //document.getElementById('summaryPlot').innerHTML = data.getProperty('AREA_ACRES');
    }

}