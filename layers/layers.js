var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Tubaba_1 = new ol.format.GeoJSON();
var features_Tubaba_1 = format_Tubaba_1.readFeatures(json_Tubaba_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tubaba_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tubaba_1.addFeatures(features_Tubaba_1);
var lyr_Tubaba_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tubaba_1, 
                style: style_Tubaba_1,
                popuplayertitle: 'Tubaba',
                interactive: true,
                title: '<img src="styles/legend/Tubaba_1.png" /> Tubaba'
            });
var format_KoordinatWisata_2 = new ol.format.GeoJSON();
var features_KoordinatWisata_2 = format_KoordinatWisata_2.readFeatures(json_KoordinatWisata_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KoordinatWisata_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KoordinatWisata_2.addFeatures(features_KoordinatWisata_2);
var lyr_KoordinatWisata_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KoordinatWisata_2, 
                style: style_KoordinatWisata_2,
                popuplayertitle: 'KoordinatWisata',
                interactive: true,
                title: '<img src="styles/legend/KoordinatWisata_2.png" /> KoordinatWisata'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Tubaba_1.setVisible(true);lyr_KoordinatWisata_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Tubaba_1,lyr_KoordinatWisata_2];
lyr_Tubaba_1.set('fieldAliases', {'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'METADATA': 'METADATA', 'UPDATED': 'UPDATED', });
lyr_KoordinatWisata_2.set('fieldAliases', {'Name': 'Name', 'Deskripsi': 'Deskripsi', 'Biaya': 'Biaya', 'JamOperasi': 'JamOperasi', 'Foto': 'Foto', });
lyr_Tubaba_1.set('fieldImages', {'KDPKAB': '', 'KDPPUM': '', 'WADMKK': '', 'WADMPR': '', 'METADATA': '', 'UPDATED': '', });
lyr_KoordinatWisata_2.set('fieldImages', {'Name': 'TextEdit', 'Deskripsi': 'TextEdit', 'Biaya': 'TextEdit', 'JamOperasi': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_Tubaba_1.set('fieldLabels', {'KDPKAB': 'no label', 'KDPPUM': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'METADATA': 'no label', 'UPDATED': 'no label', });
lyr_KoordinatWisata_2.set('fieldLabels', {'Name': 'inline label - always visible', 'Deskripsi': 'inline label - always visible', 'Biaya': 'inline label - always visible', 'JamOperasi': 'inline label - always visible', 'Foto': 'inline label - always visible', });
lyr_KoordinatWisata_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});