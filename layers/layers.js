var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_PenggunaanLahan_1 = new ol.format.GeoJSON();
var features_PenggunaanLahan_1 = format_PenggunaanLahan_1.readFeatures(json_PenggunaanLahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PenggunaanLahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PenggunaanLahan_1.addFeatures(features_PenggunaanLahan_1);
var lyr_PenggunaanLahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PenggunaanLahan_1, 
                style: style_PenggunaanLahan_1,
                popuplayertitle: 'Penggunaan Lahan',
                interactive: true,
    title: 'Penggunaan Lahan<br />\
    <img src="styles/legend/PenggunaanLahan_1_0.png" /> Empang<br />\
    <img src="styles/legend/PenggunaanLahan_1_1.png" /> Hutan<br />\
    <img src="styles/legend/PenggunaanLahan_1_2.png" /> Kebun<br />\
    <img src="styles/legend/PenggunaanLahan_1_3.png" /> Ladang<br />\
    <img src="styles/legend/PenggunaanLahan_1_4.png" /> Pdg Rumput<br />\
    <img src="styles/legend/PenggunaanLahan_1_5.png" /> Permukiman<br />\
    <img src="styles/legend/PenggunaanLahan_1_6.png" /> Sawah<br />\
    <img src="styles/legend/PenggunaanLahan_1_7.png" /> Sungai<br />\
    <img src="styles/legend/PenggunaanLahan_1_8.png" /> Tnh Kosong<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_PenggunaanLahan_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_PenggunaanLahan_1];
lyr_PenggunaanLahan_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Tutupan La': 'Tutupan La', 'Nilai Cp': 'Nilai Cp', });
lyr_PenggunaanLahan_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Tutupan La': 'TextEdit', 'Nilai Cp': 'TextEdit', });
lyr_PenggunaanLahan_1.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Tutupan La': 'inline label - always visible', 'Nilai Cp': 'inline label - always visible', });
lyr_PenggunaanLahan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});