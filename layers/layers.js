var wms_layers = [];

var format_NAMAJALAN_0 = new ol.format.GeoJSON();
var features_NAMAJALAN_0 = format_NAMAJALAN_0.readFeatures(json_NAMAJALAN_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NAMAJALAN_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NAMAJALAN_0.addFeatures(features_NAMAJALAN_0);
var lyr_NAMAJALAN_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NAMAJALAN_0, 
                style: style_NAMAJALAN_0,
                popuplayertitle: 'NAMA JALAN',
                interactive: true,
                title: '<img src="styles/legend/NAMAJALAN_0.png" /> NAMA JALAN'
            });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_BATASADMINISTRASI_2 = new ol.format.GeoJSON();
var features_BATASADMINISTRASI_2 = format_BATASADMINISTRASI_2.readFeatures(json_BATASADMINISTRASI_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATASADMINISTRASI_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATASADMINISTRASI_2.addFeatures(features_BATASADMINISTRASI_2);
var lyr_BATASADMINISTRASI_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATASADMINISTRASI_2, 
                style: style_BATASADMINISTRASI_2,
                popuplayertitle: 'BATAS ADMINISTRASI',
                interactive: true,
                title: '<img src="styles/legend/BATASADMINISTRASI_2.png" /> BATAS ADMINISTRASI'
            });
var format_KECAMATAN_3 = new ol.format.GeoJSON();
var features_KECAMATAN_3 = format_KECAMATAN_3.readFeatures(json_KECAMATAN_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KECAMATAN_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KECAMATAN_3.addFeatures(features_KECAMATAN_3);
var lyr_KECAMATAN_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KECAMATAN_3, 
                style: style_KECAMATAN_3,
                popuplayertitle: 'KECAMATAN',
                interactive: true,
                title: '<img src="styles/legend/KECAMATAN_3.png" /> KECAMATAN'
            });
var format_BLACKLINKSHP_4 = new ol.format.GeoJSON();
var features_BLACKLINKSHP_4 = format_BLACKLINKSHP_4.readFeatures(json_BLACKLINKSHP_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLACKLINKSHP_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLACKLINKSHP_4.addFeatures(features_BLACKLINKSHP_4);
var lyr_BLACKLINKSHP_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLACKLINKSHP_4, 
                style: style_BLACKLINKSHP_4,
                popuplayertitle: 'BLACK LINK SHP',
                interactive: true,
    title: 'BLACK LINK SHP<br />\
    <img src="styles/legend/BLACKLINKSHP_4_0.png" /> JALAN RAYA BANJAR-PANGANDARAN<br />\
    <img src="styles/legend/BLACKLINKSHP_4_1.png" /> JALAN RAYA CIJULANG<br />\
    <img src="styles/legend/BLACKLINKSHP_4_2.png" /> JALAN RAYA PANGANDARAN-KALIPUCANG<br />' });
var format_BLACKAREA_5 = new ol.format.GeoJSON();
var features_BLACKAREA_5 = format_BLACKAREA_5.readFeatures(json_BLACKAREA_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLACKAREA_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLACKAREA_5.addFeatures(features_BLACKAREA_5);
var lyr_BLACKAREA_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLACKAREA_5, 
                style: style_BLACKAREA_5,
                popuplayertitle: 'BLACK AREA ',
                interactive: true,
                title: '<img src="styles/legend/BLACKAREA_5.png" /> BLACK AREA '
            });
var format_BLACKAREA2_6 = new ol.format.GeoJSON();
var features_BLACKAREA2_6 = format_BLACKAREA2_6.readFeatures(json_BLACKAREA2_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLACKAREA2_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLACKAREA2_6.addFeatures(features_BLACKAREA2_6);
var lyr_BLACKAREA2_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLACKAREA2_6, 
                style: style_BLACKAREA2_6,
                popuplayertitle: 'BLACK AREA 2',
                interactive: true,
                title: '<img src="styles/legend/BLACKAREA2_6.png" /> BLACK AREA 2'
            });
var format_jalanarteri_7 = new ol.format.GeoJSON();
var features_jalanarteri_7 = format_jalanarteri_7.readFeatures(json_jalanarteri_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalanarteri_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalanarteri_7.addFeatures(features_jalanarteri_7);
var lyr_jalanarteri_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalanarteri_7, 
                style: style_jalanarteri_7,
                popuplayertitle: 'jalanarteri',
                interactive: true,
                title: '<img src="styles/legend/jalanarteri_7.png" /> jalanarteri'
            });
var format_jalankolektor_8 = new ol.format.GeoJSON();
var features_jalankolektor_8 = format_jalankolektor_8.readFeatures(json_jalankolektor_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalankolektor_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalankolektor_8.addFeatures(features_jalankolektor_8);
var lyr_jalankolektor_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalankolektor_8, 
                style: style_jalankolektor_8,
                popuplayertitle: 'jalankolektor',
                interactive: true,
                title: '<img src="styles/legend/jalankolektor_8.png" /> jalankolektor'
            });
var format_jalanlokal_9 = new ol.format.GeoJSON();
var features_jalanlokal_9 = format_jalanlokal_9.readFeatures(json_jalanlokal_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalanlokal_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalanlokal_9.addFeatures(features_jalanlokal_9);
var lyr_jalanlokal_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalanlokal_9, 
                style: style_jalanlokal_9,
                popuplayertitle: 'jalanlokal',
                interactive: true,
                title: '<img src="styles/legend/jalanlokal_9.png" /> jalanlokal'
            });
var format_RSUD_10 = new ol.format.GeoJSON();
var features_RSUD_10 = format_RSUD_10.readFeatures(json_RSUD_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RSUD_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RSUD_10.addFeatures(features_RSUD_10);
var lyr_RSUD_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RSUD_10, 
                style: style_RSUD_10,
                popuplayertitle: 'RSUD',
                interactive: true,
                title: '<img src="styles/legend/RSUD_10.png" /> RSUD'
            });
var format_BLACKSPOT_11 = new ol.format.GeoJSON();
var features_BLACKSPOT_11 = format_BLACKSPOT_11.readFeatures(json_BLACKSPOT_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLACKSPOT_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLACKSPOT_11.addFeatures(features_BLACKSPOT_11);
var lyr_BLACKSPOT_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLACKSPOT_11, 
                style: style_BLACKSPOT_11,
                popuplayertitle: 'BLACKSPOT',
                interactive: true,
                title: '<img src="styles/legend/BLACKSPOT_11.png" /> BLACKSPOT'
            });
var format_KLINIK_12 = new ol.format.GeoJSON();
var features_KLINIK_12 = format_KLINIK_12.readFeatures(json_KLINIK_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KLINIK_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KLINIK_12.addFeatures(features_KLINIK_12);
var lyr_KLINIK_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KLINIK_12, 
                style: style_KLINIK_12,
                popuplayertitle: 'KLINIK ',
                interactive: true,
                title: '<img src="styles/legend/KLINIK_12.png" /> KLINIK '
            });
var format_JENISFASKES_13 = new ol.format.GeoJSON();
var features_JENISFASKES_13 = format_JENISFASKES_13.readFeatures(json_JENISFASKES_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JENISFASKES_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JENISFASKES_13.addFeatures(features_JENISFASKES_13);
var lyr_JENISFASKES_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JENISFASKES_13, 
                style: style_JENISFASKES_13,
                popuplayertitle: 'JENIS FASKES ',
                interactive: true,
                title: '<img src="styles/legend/JENISFASKES_13.png" /> JENIS FASKES '
            });

lyr_NAMAJALAN_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_BATASADMINISTRASI_2.setVisible(true);lyr_KECAMATAN_3.setVisible(true);lyr_BLACKLINKSHP_4.setVisible(true);lyr_BLACKAREA_5.setVisible(true);lyr_BLACKAREA2_6.setVisible(true);lyr_jalanarteri_7.setVisible(true);lyr_jalankolektor_8.setVisible(true);lyr_jalanlokal_9.setVisible(true);lyr_RSUD_10.setVisible(true);lyr_BLACKSPOT_11.setVisible(true);lyr_KLINIK_12.setVisible(true);lyr_JENISFASKES_13.setVisible(true);
var layersList = [lyr_NAMAJALAN_0,lyr_GoogleSatellite_1,lyr_BATASADMINISTRASI_2,lyr_KECAMATAN_3,lyr_BLACKLINKSHP_4,lyr_BLACKAREA_5,lyr_BLACKAREA2_6,lyr_jalanarteri_7,lyr_jalankolektor_8,lyr_jalanlokal_9,lyr_RSUD_10,lyr_BLACKSPOT_11,lyr_KLINIK_12,lyr_JENISFASKES_13];
lyr_NAMAJALAN_0.set('fieldAliases', {'Status_Jln': 'Status_Jln', 'Nama_Jln': 'Nama_Jln', 'Fungsi_Jln': 'Fungsi_Jln', 'SumberData': 'SumberData', 'Pjg_Jln_M': 'Pjg_Jln_M', 'Shape_Leng': 'Shape_Leng', 'layer': 'layer', 'path': 'path', });
lyr_BATASADMINISTRASI_2.set('fieldAliases', {'DESA': 'DESA', 'KECAMATAN': 'KECAMATAN', 'PROVINSI': 'PROVINSI', 'Luas': 'Luas', });
lyr_KECAMATAN_3.set('fieldAliases', {'PROVINSI': 'PROVINSI', 'KABUPATEN': 'KABUPATEN', 'KECAMATAN': 'KECAMATAN', 'Jumlah Kejadian': 'Jumlah Kejadian', 'Jumlah Korban': 'Jumlah Korban', 'MD': 'MD', 'LB': 'LB', 'LR': 'LR', });
lyr_BLACKLINKSHP_4.set('fieldAliases', {'id': 'id', 'NAMA JALAN': 'NAMA JALAN', 'PANJANG M': 'PANJANG M', 'FOTO.': 'FOTO.', });
lyr_BLACKAREA_5.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'DESA': 'DESA', 'NAMA AREA': 'NAMA AREA', 'BlackLink': 'BlackLink', 'BlackSpot': 'BlackSpot', });
lyr_BLACKAREA2_6.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'DESA': 'DESA', 'NAMA AREA': 'NAMA AREA', 'BlackLink': 'BlackLink', 'BlackSpot': 'BlackSpot', });
lyr_jalanarteri_7.set('fieldAliases', {'Status_Jln': 'Status_Jln', 'Nama_Jln': 'Nama_Jln', 'Fungsi_Jln': 'Fungsi_Jln', 'Pjg_Jln_M': 'Pjg_Jln_M', });
lyr_jalankolektor_8.set('fieldAliases', {'Status_Jln': 'Status_Jln', 'Nama_Jln': 'Nama_Jln', 'Fungsi_Jln': 'Fungsi_Jln', 'Pjg_Jln_M': 'panjang(m)', });
lyr_jalanlokal_9.set('fieldAliases', {'Status_Jln': 'Status_Jln', 'Nama_Jln': 'Nama_Jln', 'Fungsi_Jln': 'Fungsi_Jln', 'Pjg_Jln_M': 'Pjg_Jln_M', });
lyr_RSUD_10.set('fieldAliases', {'NO': 'NO', 'Nama Rumah': 'Nama Rumah', 'Alamat': 'Alamat', 'Status RS': 'Status RS', 'Direktur': 'Direktur', 'Nama Labor': 'Nama Labor', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Jenis': 'Jenis', 'Pelayanan': 'Pelayanan', 'No Telp': 'No Telp', 'Jenis Dokt': 'Jenis Dokt', 'FOTO -': 'FOTO -', });
lyr_BLACKSPOT_11.set('fieldAliases', {'No': 'No', 'Nama': 'Nama', 'Risiko': 'Risiko', 'X': 'X', 'Y': 'Y', 'Bahaya': 'Bahaya', 'Jenis': 'Jenis', 'Faskes': 'Faskes', 'Jarak': 'Jarak', 'Maps': 'Maps', 'Gambar': 'Gambar', });
lyr_KLINIK_12.set('fieldAliases', {'FASKES': 'FASKES', 'ALAMAT': 'ALAMAT', 'NO TLP': 'NO TLP', 'KODE': 'KODE', 'JENIS': 'JENIS', 'PELAYANAN': 'PELAYANAN', 'Maps': 'Maps', 'y': 'y', 'x': 'x', 'GAMBAR': 'GAMBAR', });
lyr_JENISFASKES_13.set('fieldAliases', {'NO': 'NO', 'PUSKESMAS': 'PUSKESMAS', 'Kabupaten': 'Kabupaten', 'Alamat': 'Alamat', 'Jenis': 'Jenis', 'Tmpt tidur': 'Tmpt tidur', 'Ambulans': 'Ambulans', 'x': 'x', 'y': 'y', 'Foto': 'Foto', });
lyr_NAMAJALAN_0.set('fieldImages', {'Status_Jln': '', 'Nama_Jln': '', 'Fungsi_Jln': '', 'SumberData': '', 'Pjg_Jln_M': '', 'Shape_Leng': '', 'layer': '', 'path': '', });
lyr_BATASADMINISTRASI_2.set('fieldImages', {'DESA': 'TextEdit', 'KECAMATAN': 'TextEdit', 'PROVINSI': 'TextEdit', 'Luas': 'TextEdit', });
lyr_KECAMATAN_3.set('fieldImages', {'PROVINSI': 'TextEdit', 'KABUPATEN': 'TextEdit', 'KECAMATAN': 'TextEdit', 'Jumlah Kejadian': 'TextEdit', 'Jumlah Korban': 'TextEdit', 'MD': 'TextEdit', 'LB': 'TextEdit', 'LR': 'TextEdit', });
lyr_BLACKLINKSHP_4.set('fieldImages', {'id': 'TextEdit', 'NAMA JALAN': 'TextEdit', 'PANJANG M': 'TextEdit', 'FOTO.': 'ExternalResource', });
lyr_BLACKAREA_5.set('fieldImages', {'OBJECTID_1': '', 'DESA': '', 'NAMA AREA': '', 'BlackLink': '', 'BlackSpot': '', });
lyr_BLACKAREA2_6.set('fieldImages', {'OBJECTID_1': 'Range', 'DESA': 'TextEdit', 'NAMA AREA': 'TextEdit', 'BlackLink': 'TextEdit', 'BlackSpot': 'TextEdit', });
lyr_jalanarteri_7.set('fieldImages', {'Status_Jln': 'TextEdit', 'Nama_Jln': 'TextEdit', 'Fungsi_Jln': 'TextEdit', 'Pjg_Jln_M': 'TextEdit', });
lyr_jalankolektor_8.set('fieldImages', {'Status_Jln': 'TextEdit', 'Nama_Jln': 'TextEdit', 'Fungsi_Jln': 'TextEdit', 'Pjg_Jln_M': 'TextEdit', });
lyr_jalanlokal_9.set('fieldImages', {'Status_Jln': 'TextEdit', 'Nama_Jln': 'TextEdit', 'Fungsi_Jln': 'TextEdit', 'Pjg_Jln_M': 'TextEdit', });
lyr_RSUD_10.set('fieldImages', {'NO': 'CheckBox', 'Nama Rumah': 'TextEdit', 'Alamat': 'TextEdit', 'Status RS': 'TextEdit', 'Direktur': 'TextEdit', 'Nama Labor': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Jenis': 'TextEdit', 'Pelayanan': 'TextEdit', 'No Telp': 'TextEdit', 'Jenis Dokt': 'TextEdit', 'FOTO -': 'ExternalResource', });
lyr_BLACKSPOT_11.set('fieldImages', {'No': 'TextEdit', 'Nama': 'TextEdit', 'Risiko': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Bahaya': 'TextEdit', 'Jenis': 'TextEdit', 'Faskes': 'TextEdit', 'Jarak': 'TextEdit', 'Maps': 'TextEdit', 'Gambar': 'ExternalResource', });
lyr_KLINIK_12.set('fieldImages', {'FASKES': 'TextEdit', 'ALAMAT': 'TextEdit', 'NO TLP': 'TextEdit', 'KODE': 'TextEdit', 'JENIS': 'TextEdit', 'PELAYANAN': 'TextEdit', 'Maps': 'TextEdit', 'y': 'TextEdit', 'x': 'TextEdit', 'GAMBAR': 'ExternalResource', });
lyr_JENISFASKES_13.set('fieldImages', {'NO': 'TextEdit', 'PUSKESMAS': 'TextEdit', 'Kabupaten': 'TextEdit', 'Alamat': 'TextEdit', 'Jenis': 'TextEdit', 'Tmpt tidur': 'TextEdit', 'Ambulans': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_NAMAJALAN_0.set('fieldLabels', {'Status_Jln': 'inline label - visible with data', 'Nama_Jln': 'inline label - visible with data', 'Fungsi_Jln': 'inline label - visible with data', 'SumberData': 'inline label - visible with data', 'Pjg_Jln_M': 'inline label - visible with data', 'Shape_Leng': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'path': 'inline label - visible with data', });
lyr_BATASADMINISTRASI_2.set('fieldLabels', {'DESA': 'inline label - visible with data', 'KECAMATAN': 'inline label - visible with data', 'PROVINSI': 'inline label - visible with data', 'Luas': 'inline label - visible with data', });
lyr_KECAMATAN_3.set('fieldLabels', {'PROVINSI': 'inline label - visible with data', 'KABUPATEN': 'inline label - visible with data', 'KECAMATAN': 'inline label - visible with data', 'Jumlah Kejadian': 'inline label - visible with data', 'Jumlah Korban': 'inline label - visible with data', 'MD': 'inline label - visible with data', 'LB': 'inline label - visible with data', 'LR': 'inline label - visible with data', });
lyr_BLACKLINKSHP_4.set('fieldLabels', {'id': 'inline label - visible with data', 'NAMA JALAN': 'inline label - visible with data', 'PANJANG M': 'inline label - visible with data', 'FOTO.': 'inline label - visible with data', });
lyr_BLACKAREA_5.set('fieldLabels', {'OBJECTID_1': 'inline label - visible with data', 'DESA': 'inline label - visible with data', 'NAMA AREA': 'inline label - visible with data', 'BlackLink': 'inline label - visible with data', 'BlackSpot': 'inline label - visible with data', });
lyr_BLACKAREA2_6.set('fieldLabels', {'OBJECTID_1': 'inline label - visible with data', 'DESA': 'inline label - visible with data', 'NAMA AREA': 'inline label - visible with data', 'BlackLink': 'inline label - visible with data', 'BlackSpot': 'inline label - visible with data', });
lyr_jalanarteri_7.set('fieldLabels', {'Status_Jln': 'inline label - visible with data', 'Nama_Jln': 'inline label - visible with data', 'Fungsi_Jln': 'inline label - visible with data', 'Pjg_Jln_M': 'inline label - visible with data', });
lyr_jalankolektor_8.set('fieldLabels', {'Status_Jln': 'inline label - visible with data', 'Nama_Jln': 'inline label - visible with data', 'Fungsi_Jln': 'inline label - visible with data', 'Pjg_Jln_M': 'no label', });
lyr_jalanlokal_9.set('fieldLabels', {'Status_Jln': 'inline label - visible with data', 'Nama_Jln': 'inline label - visible with data', 'Fungsi_Jln': 'inline label - visible with data', 'Pjg_Jln_M': 'inline label - visible with data', });
lyr_RSUD_10.set('fieldLabels', {'NO': 'inline label - visible with data', 'Nama Rumah': 'inline label - visible with data', 'Alamat': 'inline label - visible with data', 'Status RS': 'inline label - visible with data', 'Direktur': 'inline label - visible with data', 'Nama Labor': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'Jenis': 'inline label - visible with data', 'Pelayanan': 'inline label - visible with data', 'No Telp': 'inline label - visible with data', 'Jenis Dokt': 'inline label - visible with data', 'FOTO -': 'inline label - visible with data', });
lyr_BLACKSPOT_11.set('fieldLabels', {'No': 'inline label - visible with data', 'Nama': 'inline label - visible with data', 'Risiko': 'inline label - visible with data', 'X': 'inline label - visible with data', 'Y': 'inline label - visible with data', 'Bahaya': 'inline label - visible with data', 'Jenis': 'inline label - visible with data', 'Faskes': 'inline label - visible with data', 'Jarak': 'inline label - visible with data', 'Maps': 'inline label - visible with data', 'Gambar': 'inline label - visible with data', });
lyr_KLINIK_12.set('fieldLabels', {'FASKES': 'inline label - visible with data', 'ALAMAT': 'inline label - visible with data', 'NO TLP': 'inline label - visible with data', 'KODE': 'inline label - visible with data', 'JENIS': 'inline label - visible with data', 'PELAYANAN': 'inline label - visible with data', 'Maps': 'inline label - visible with data', 'y': 'inline label - visible with data', 'x': 'inline label - visible with data', 'GAMBAR': 'inline label - visible with data', });
lyr_JENISFASKES_13.set('fieldLabels', {'NO': 'inline label - visible with data', 'PUSKESMAS': 'inline label - visible with data', 'Kabupaten': 'inline label - visible with data', 'Alamat': 'inline label - visible with data', 'Jenis': 'inline label - visible with data', 'Tmpt tidur': 'inline label - visible with data', 'Ambulans': 'inline label - visible with data', 'x': 'inline label - visible with data', 'y': 'inline label - visible with data', 'Foto': 'inline label - visible with data', });
lyr_JENISFASKES_13.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});