
"use strict";

/*
|--------------------------------------------------------------------------
| CLIENTES ORDENADOS POR ORDEN_BLOQUE
|--------------------------------------------------------------------------
| CAM = Comercial Amaya
| AFT = Amaya Futuro
|
| lat/lng = null significa que falta tomar las coordenadas.
| El navegador debe utilizar únicamente clientes con coordenadas válidas.
|--------------------------------------------------------------------------
*/

const clientes = [

    // ORDEN 1
    {
        id: "CAM-1172214",
        orden_bloque: 1,
        empresa: "CAM",
        tarjeta: "1172214",
        codigo_cliente: "1163477",
        nombre: "ALBERTO GARCIA",
        direccion: "COL BELLA VISTA CALL PPL CASA DE LADRILLO ROJO PORTON CICLON",
        lat: 13.8354847,
        lng: -89.4353035
    },
    {
        id: "AFT-15696",
        orden_bloque: 1,
        empresa: "AFT",
        tarjeta: "15696",
        codigo_cliente: "13360",
        nombre: "SILVIA ROXANA SANDOVAL",
        direccion: "LOTIFICACION SAN PEDRO EL SITIO KM 38 CIUDAD ARCE",
        lat: null,
        lng: null
    },

    // ORDEN 2
    {
        id: "CAM-1173123",
        orden_bloque: 2,
        empresa: "CAM",
        tarjeta: "1173123",
        codigo_cliente: "1164351",
        nombre: "ANGELICA MERCADO",
        direccion: "COL BELLA VISTA CALLE PPL TELA CICLON EN LA BAJADA",
        lat: 13.8354227,
        lng: -89.4353475
    },
    {
        id: "AFT-24534",
        orden_bloque: 2,
        empresa: "AFT",
        tarjeta: "24534",
        codigo_cliente: "20982",
        nombre: "MARTA MURCIA",
        direccion: "COLONIA SANTA LUCIA CALLE AL CEMENTERIO VENTA DE VERDURAS",
        lat: 13.8341197,
        lng: -89.4273036
    },

    // ORDEN 3
    {
        id: "CAM-1209282",
        orden_bloque: 3,
        empresa: "CAM",
        tarjeta: "1209282",
        codigo_cliente: "1193729",
        nombre: "SANDRA HERNANDEZ",
        direccion: "COL BELLA VISTA PSJ AL FONDO PUERTA DE LAMINA",
        lat: null,
        lng: null
    },

    // ORDEN 4
    {
        id: "CAM-1194076",
        orden_bloque: 4,
        empresa: "CAM",
        tarjeta: "1194076",
        codigo_cliente: "1184255",
        nombre: "MARIA HERNANDEZ",
        direccion: "COL BELLA VISTA 22 PSJ ABAJO",
        lat: 13.8355085,
        lng: -89.4353281
    },

    // ORDEN 5
    {
        id: "CAM-1166255",
        orden_bloque: 5,
        empresa: "CAM",
        tarjeta: "1166255",
        codigo_cliente: "1157827",
        nombre: "MARITZA BARRERA VASQUEZ",
        direccion: "LOTIFICACION VILLA CANTON SANTA ROSA 2DA ZONA",
        lat: null,
        lng: null
    },

    // ORDEN 6
    {
        id: "CAM-1196302",
        orden_bloque: 6,
        empresa: "CAM",
        tarjeta: "1196302",
        codigo_cliente: "1169478",
        nombre: "ESTER GALLARDO",
        direccion: "COLONIA LAS LOMAS PASAJE PAIMENTADO",
        lat: 13.8347477,
        lng: -89.4337962
    },

    // ORDEN 7
    {
        id: "CAM-1205182",
        orden_bloque: 7,
        empresa: "CAM",
        tarjeta: "1205182",
        codigo_cliente: "1181655",
        nombre: "MARIA CRUZ",
        direccion: "COL LAS LOMAS PSJ PAIMENTADO PUERTA NEGRA",
        lat: 13.8347522,
        lng: -89.4338032
    },

    // ORDEN 8
    {
        id: "CAM-1160159",
        orden_bloque: 8,
        empresa: "CAM",
        tarjeta: "1160159",
        codigo_cliente: "1152108",
        nombre: "PAOLA HERNANDEZ PINEDA",
        direccion: "COL RECIDENCIAL LAS LOMAS",
        lat: null,
        lng: null
    },

    // ORDEN 9
    {
        id: "CAM-1203953",
        orden_bloque: 9,
        empresa: "CAM",
        tarjeta: "1203953",
        codigo_cliente: "1176565",
        nombre: "ELSI GUARDADO",
        direccion: "COLONIA LAS LOMAS CANTON SANTA ROSA",
        lat: 13.8350962,
        lng: -89.434501
    },

    // ORDEN 10
    {
        id: "CAM-1143386",
        orden_bloque: 10,
        empresa: "CAM",
        tarjeta: "1143386",
        codigo_cliente: "1136294",
        nombre: "CECILIA GUADALUPE",
        direccion: "RESIDENCIAL LAS LOMAS CASA 132",
        lat: null,
        lng: null
    },

    // ORDEN 11
    {
        id: "CAM-1156064",
        orden_bloque: 11,
        empresa: "CAM",
        tarjeta: "1156064",
        codigo_cliente: "1148274",
        nombre: "MARIA DE LOS ANGELES COLINDRES",
        direccion: "COLONIA LAS LOMAS PASAJE 5 CASA 113",
        lat: null,
        lng: null
    },

    // ORDEN 12
    {
        id: "CAM-1157250",
        orden_bloque: 12,
        empresa: "CAM",
        tarjeta: "1157250",
        codigo_cliente: "1149368",
        nombre: "MARIA MANZANARES",
        direccion: "COLONIA EL BOSQUE ULTIMA CASA",
        lat: null,
        lng: null
    },

    // ORDEN 13
    {
        id: "CAM-1209635",
        orden_bloque: 13,
        empresa: "CAM",
        tarjeta: "1209635",
        codigo_cliente: "1193938",
        nombre: "MARIA CERRITOS",
        direccion: "CANTON SANTA ROSA FRENTE A MERCADITO",
        lat: 13.837837837837839,
        lng: -89.44278579380288
    },

    // ORDEN 14
    {
        id: "CAM-1209601",
        orden_bloque: 14,
        empresa: "CAM",
        tarjeta: "1209601",
        codigo_cliente: "1193916",
        nombre: "ARACELY SABELA",
        direccion: "SANTA ROSA PSJ 2 CASA VERDE",
        lat: 13.837837837837839,
        lng: -89.44278579380288
    },

    // ORDEN 15
    {
        id: "CAM-1168928",
        orden_bloque: 15,
        empresa: "CAM",
        tarjeta: "1168928",
        codigo_cliente: "1160365",
        nombre: "VERONICA FLORES",
        direccion: "COLONIA EL BOSQUE CAS 19 CASA CELESTE",
        lat: 13.8319505,
        lng: -89.4325096
    },

    // ORDEN 16
    {
        id: "CAM-1168923",
        orden_bloque: 16,
        empresa: "CAM",
        tarjeta: "1168923",
        codigo_cliente: "1160360",
        nombre: "TATIANA MARTINEZ",
        direccion: "COLONIA LA BOMBA CASA 19 ESQUINA PASAJE 2",
        lat: 13.8320729,
        lng: -89.4326281
    },

    // ORDEN 17
    {
        id: "CAM-1209628",
        orden_bloque: 17,
        empresa: "CAM",
        tarjeta: "1209628",
        codigo_cliente: "1171834",
        nombre: "MARIA ERCILIA CABALLERO",
        direccion: "COL. EL BOSQUE 2 POL. C",
        lat: null,
        lng: null
    },

    // ORDEN 18
    {
        id: "CAM-1194884",
        orden_bloque: 18,
        empresa: "CAM",
        tarjeta: "1194884",
        codigo_cliente: "1184900",
        nombre: "YESSENIA ELIZABETH VASQUEZ",
        direccion: "LOTIFICACION EL BOSQUE 2 POL.C",
        lat: null,
        lng: null
    },

    // ORDEN 19
    {
        id: "CAM-1168922",
        orden_bloque: 19,
        empresa: "CAM",
        tarjeta: "1168922",
        codigo_cliente: "1160359",
        nombre: "ASTRID MENDEZ",
        direccion: "COLONIA LA BOMBA CASA 3 ESQUINA",
        lat: null,
        lng: null
    },

    // ORDEN 20
    {
        id: "CAM-1200572",
        orden_bloque: 20,
        empresa: "CAM",
        tarjeta: "1200572",
        codigo_cliente: "1188467",
        nombre: "YOSELIN GOMEZ",
        direccion: "CANTON SNATA ROSA ZONA -2",
        lat: 13.8345238,
        lng: -89.4323919
    },

    // ORDEN 21
    {
        id: "CAM-1178511",
        orden_bloque: 21,
        empresa: "CAM",
        tarjeta: "1178511",
        codigo_cliente: "1169479",
        nombre: "CARINA GOMEZ",
        direccion: "CALLE AL CASTAÑO POR LINEA PORTON AUZL",
        lat: 13.834529,
        lng: -89.4323919
    },

    // ORDEN 22
    {
        id: "CAM-1136342",
        orden_bloque: 22,
        empresa: "CAM",
        tarjeta: "1136342",
        codigo_cliente: "1129626",
        nombre: "JULIA GOMEZ",
        direccion: "CALLE AL CASTAÑO POR LINEA PUERTA AZUL",
        lat: 13.8345719,
        lng: -89.4322591
    },

    // ORDEN 23
    {
        id: "CAM-1209602",
        orden_bloque: 23,
        empresa: "CAM",
        tarjeta: "1209602",
        codigo_cliente: "1193917",
        nombre: "GABRIELA CALDERON",
        direccion: "SANTA LUCIA CASA 7 CELESTE",
        lat: 13.837837837837839,
        lng: -89.44278579380288
    },

    // ORDEN 24
    {
        id: "CAM-1209637",
        orden_bloque: 24,
        empresa: "CAM",
        tarjeta: "1209637",
        codigo_cliente: "1193940",
        nombre: "CLAUDIA MARIBEL GARCIA",
        direccion: "CANTON SANTA ROSA 1ER PASAJE CASA DE LADRILLO",
        lat: 13.837837837837839,
        lng: -89.44278579380288
    },

    // ORDEN 25
    {
        id: "CAM-1209603",
        orden_bloque: 25,
        empresa: "CAM",
        tarjeta: "1209603",
        codigo_cliente: "1193918",
        nombre: "CLAUDIA GARCIA",
        direccion: "CANTON SNATA ROSA PSJ 2 MENO IZQ",
        lat: 13.837837837837839,
        lng: -89.44278579380288
    },

    // ORDEN 26
    {
        id: "CAM-1135795",
        orden_bloque: 26,
        empresa: "CAM",
        tarjeta: "1135795",
        codigo_cliente: "1129104",
        nombre: "SILVIA MARICELA SANCHEZ",
        direccion: "CANTON SANTA ROSA 2 ZONA CASA 6 EN PASAJE",
        lat: 13.8351029,
        lng: -89.4310823
    },

    // ORDEN 27
    {
        id: "CAM-1205703",
        orden_bloque: 27,
        empresa: "CAM",
        tarjeta: "1205703",
        codigo_cliente: "1176904",
        nombre: "EVANGELINA HERNANDEZ",
        direccion: "SANTA LUCIA 2 ZONA CALLE LOS BARRIENTO PO. 7 CASA 5",
        lat: 13.8348314,
        lng: -89.4310923
    },

    // ORDEN 28
    {
        id: "CAM-1157237",
        orden_bloque: 28,
        empresa: "CAM",
        tarjeta: "1157237",
        codigo_cliente: "1149355",
        nombre: "HIVET HERLINDA VARTO",
        direccion: "CASERIO EL CASTAÑO CASA DESPUES DE LA SERVECERIA",
        lat: 13.8312454,
        lng: -89.427142
    },

    // ORDEN 29
    {
        id: "CAM-1193712",
        orden_bloque: 29,
        empresa: "CAM",
        tarjeta: "1193712",
        codigo_cliente: "1183914",
        nombre: "MARIO GUSMAN",
        direccion: "COL BONANZA CANTON SANTA LUCIA",
        lat: 13.8337674,
        lng: -89.4272842
    },

    // ORDEN 30
    {
        id: "CAM-1209634",
        orden_bloque: 30,
        empresa: "CAM",
        tarjeta: "1209634",
        codigo_cliente: "1193937",
        nombre: "LUZ ALVARENGA",
        direccion: "COL. BONANZA CALLE PPA. CANTON SANTA ROSA",
        lat: null,
        lng: null
    },

    // ORDEN 31
    {
        id: "CAM-1209636",
        orden_bloque: 31,
        empresa: "CAM",
        tarjeta: "1209636",
        codigo_cliente: "1193939",
        nombre: "BEATRIZ RAMIREZ",
        direccion: "LOTIFICACION BONANZA CASA COLOR BLANCA CON GRADAS",
        lat: 13.837837837837839,
        lng: -89.44278579380288
    },

    // ORDEN 32
    {
        id: "CAM-1209604",
        orden_bloque: 32,
        empresa: "CAM",
        tarjeta: "1209604",
        codigo_cliente: "1193919",
        nombre: "GABRIELA RAMIREZ",
        direccion: "LOT BONAZA CASA CON CERAMICA ADELANTE DE MAITE",
        lat: 13.837837837837839,
        lng: -89.44278579380288
    },

    // ORDEN 33
    {
        id: "CAM-1209605",
        orden_bloque: 33,
        empresa: "CAM",
        tarjeta: "1209605",
        codigo_cliente: "1193920",
        nombre: "MARLIN LIMA",
        direccion: "COL. BONANZA ULTIMA CALLE LOTE 1 POL. 2",
        lat: 13.837837837837839,
        lng: -89.44278579380288
    },

    // ORDEN 34
    {
        id: "CAM-1185939",
        orden_bloque: 34,
        empresa: "CAM",
        tarjeta: "1185939",
        codigo_cliente: "1176599",
        nombre: "CRUZ ROMERO",
        direccion: "COL. BONANZA PSJ 3 CASA 7 ROSADA CICLON",
        lat: 13.837837837837839,
        lng: -89.44278579380288
    },

    // ORDEN 35
    {
        id: "CAM-1194533",
        orden_bloque: 35,
        empresa: "CAM",
        tarjeta: "1194533",
        codigo_cliente: "1184672",
        nombre: "ANA CRUZ",
        direccion: "COLONIA BONANZA PASAJE 1 CASA AL FONDO ENREJADO",
        lat: 13.8333912,
        lng: -89.4266575
    },

    // ORDEN 36
    {
        id: "CAM-1162207",
        orden_bloque: 36,
        empresa: "CAM",
        tarjeta: "1162207",
        codigo_cliente: "1154015",
        nombre: "ANTONIO LEAL FLORES",
        direccion: "COL SANTA LUCIA CALLE PPL CALLEJAS",
        lat: null,
        lng: null
    },

    // ORDEN 37
    {
        id: "CAM-1181629",
        orden_bloque: 37,
        empresa: "CAM",
        tarjeta: "1181629",
        codigo_cliente: "1172494",
        nombre: "RAFAEL LOPEZ",
        direccion: "SANTA LUCIA 2 ZONA CALLE AL CEMENTERIO",
        lat: 13.837837837837839,
        lng: -89.44278579380288
    },

    // ORDEN 38
    {
        id: "CAM-1194537",
        orden_bloque: 38,
        empresa: "CAM",
        tarjeta: "1194537",
        codigo_cliente: "1177122",
        nombre: "RAFAEL LOPEZ",
        direccion: "SANTA LUCIA 2 ZONA CALLE AL CEMENTERIO",
        lat: 13.837837837837839,
        lng: -89.42422919923985
    },

    // ORDEN 39
    {
        id: "CAM-1185934",
        orden_bloque: 39,
        empresa: "CAM",
        tarjeta: "1185934",
        codigo_cliente: "1176594",
        nombre: "ROSA DALILA LOPEZ",
        direccion: "CALLE AL CEMENTERIO FTE A IGLESIA TORTILLERIA",
        lat: 13.8320661,
        lng: -89.4251764
    },

    // ORDEN 40
    {
        id: "CAM-1185937",
        orden_bloque: 40,
        empresa: "CAM",
        tarjeta: "1185937",
        codigo_cliente: "1176597",
        nombre: "IRMA GUADALUPE AMAYA",
        direccion: "CANTON SANTA UCIA 2 ZONA CALLE AL RIO AMAYO",
        lat: 13.8315841,
        lng: -89.4241724
    },

    // ORDEN 41
    {
        id: "CAM-1208496",
        orden_bloque: 41,
        empresa: "CAM",
        tarjeta: "1208496",
        codigo_cliente: "1184906",
        nombre: "SANDRA GARCIA",
        direccion: "COLONIA SANTA LUCIA 2 ZONA CALLE PPL",
        lat: 13.837837837837839,
        lng: -89.42422919923985
    },

    // ORDEN 42
    {
        id: "CAM-1204750",
        orden_bloque: 42,
        empresa: "CAM",
        tarjeta: "1204750",
        codigo_cliente: "1183915",
        nombre: "BEATRIZ QUIJADA",
        direccion: "COL SANTA LUCIA 2 ZONA",
        lat: 13.8311103,
        lng: -89.4218496
    },

    // ORDEN 43
    {
        id: "CAM-1198400",
        orden_bloque: 43,
        empresa: "CAM",
        tarjeta: "1198400",
        codigo_cliente: "1169501",
        nombre: "KAREN QUIJADA",
        direccion: "COLONIA SANTA LUCIA 2 CALLE POR EL MOLINO CHAPARRAL",
        lat: 13.837837837837839,
        lng: -89.42422919923985
    },

    // ORDEN 44
    {
        id: "CAM-1194886",
        orden_bloque: 44,
        empresa: "CAM",
        tarjeta: "1194886",
        codigo_cliente: "1184902",
        nombre: "MAYERLI PEREDOMO",
        direccion: "COLONIA LUCIA 2DA ZONA",
        lat: 13.8317328,
        lng: -89.4211966
    },

    // ORDEN 45
    {
        id: "CAM-1198106",
        orden_bloque: 45,
        empresa: "CAM",
        tarjeta: "1198106",
        codigo_cliente: "1186890",
        nombre: "ANDREA RAMIREZ",
        direccion: "COL SNATA LUCIA 1 ZONA CALLE AL MOLINO",
        lat: 13.8340081,
        lng: -89.4207627
    },

    // ORDEN 46
    {
        id: "CAM-1194532",
        orden_bloque: 46,
        empresa: "CAM",
        tarjeta: "1194532",
        codigo_cliente: "1184671",
        nombre: "ROXANA RAMIREZ",
        direccion: "COLONIA SANTA LUCIA PASAJE LOS FIGUEROA EN TIENDA",
        lat: 13.8340078,
        lng: -89.4207641
    },

    // ORDEN 47
    {
        id: "CAM-1208185",
        orden_bloque: 47,
        empresa: "CAM",
        tarjeta: "1208185",
        codigo_cliente: "1193016",
        nombre: "VICTOR RAMIRES",
        direccion: "COL SANTA LUCIA PSJ FIGUEROA AL FINAL",
        lat: 13.8339943,
        lng: -89.4207564
    },

    // ORDEN 48
    {
        id: "CAM-1195525",
        orden_bloque: 48,
        empresa: "CAM",
        tarjeta: "1195525",
        codigo_cliente: "1185317",
        nombre: "CECILIA RAMIREZ",
        direccion: "COLONIA SANTA LUCIA PASAJE LOS FIGUEROS CELESTE BLOCK TELA CICLON",
        lat: 13.8340102,
        lng: -89.4207662
    },

    // ORDEN 49
    {
        id: "CAM-1185930",
        orden_bloque: 49,
        empresa: "CAM",
        tarjeta: "1185930",
        codigo_cliente: "1176590",
        nombre: "DOLORES BONILLA",
        direccion: "COL. SANTA LUCIA FTE A EX ESTABLO PORTON AZUL",
        lat: 13.8333333,
        lng: -89.4198134
    },

    // ORDEN 50
    {
        id: "CAM-1198401",
        orden_bloque: 50,
        empresa: "CAM",
        tarjeta: "1198401",
        codigo_cliente: "1187069",
        nombre: "MARIELOS SEGURA",
        direccion: "COL SNATA LUCIA 1 ZONA PSJ DE LA CANCHA",
        lat: 13.8340031,
        lng: -89.419374
    },

    // ORDEN 51
    {
        id: "CAM-1194885",
        orden_bloque: 51,
        empresa: "CAM",
        tarjeta: "1194885",
        codigo_cliente: "1184901",
        nombre: "HUGO GONZALEZ",
        direccion: "COLONIA SANTA LUCIA CALLE AL RIO",
        lat: 13.837837837837839,
        lng: -89.42422919923985
    },

    // ORDEN 52
    {
        id: "CAM-1201325",
        orden_bloque: 52,
        empresa: "CAM",
        tarjeta: "1201325",
        codigo_cliente: "1176589",
        nombre: "PEDRO ACEVEDO MENJIVAR",
        direccion: "COL COCAL CALLE PPAL CASA 4 FTE A CONACASTE",
        lat: 13.8301283,
        lng: -89.4198626
    },

    // ORDEN 53
    {
        id: "CAM-1194883",
        orden_bloque: 53,
        empresa: "CAM",
        tarjeta: "1194883",
        codigo_cliente: "1184899",
        nombre: "MILEYDI ARTIAGA",
        direccion: "LOTIFICACION EL COCAL PASAJE 2 CASA CELESTE",
        lat: 13.8284191,
        lng: -89.4186614
    },

    // ORDEN 54
    {
        id: "CAM-1195203",
        orden_bloque: 54,
        empresa: "CAM",
        tarjeta: "1195203",
        codigo_cliente: "1185105",
        nombre: "SAILVIA MARTINEZ",
        direccion: "COLONIA SANTA LUCIA 1 PASAJE DE LA CANCHA ARRIBA DE LA TIENDA",
        lat: 13.8293289,
        lng: -89.4219861
    },

    // ORDEN 55
    {
        id: "CAM-1209633",
        orden_bloque: 55,
        empresa: "CAM",
        tarjeta: "1209633",
        codigo_cliente: "1193936",
        nombre: "VERONICA VALLADARES",
        direccion: "CANTON SANTA LUCIA ZONA #2 POR CANCHA",
        lat: 13.837837837837839,
        lng: -89.42422919923985
    },

    // ORDEN 56
    {
        id: "CAM-1207791",
        orden_bloque: 56,
        empresa: "CAM",
        tarjeta: "1207791",
        codigo_cliente: "1192789",
        nombre: "KARLA EUGENIA FLAMENCO",
        direccion: "SANTA LUCIA PRIMERA ZONA ATRAS DE SILVIA",
        lat: 13.8293781,
        lng: -89.4220233
    },

    // ORDEN 57
    {
        id: "CAM-1209281",
        orden_bloque: 57,
        empresa: "CAM",
        tarjeta: "1209281",
        codigo_cliente: "1134914",
        nombre: "ERMELINDA SAGETH",
        direccion: "CANTON SANTA LUCIA 2 ZONA POR LA CANCHONA",
        lat: null,
        lng: null
    },

    // ORDEN 58
    {
        id: "CAM-1186735",
        orden_bloque: 58,
        empresa: "CAM",
        tarjeta: "1186735",
        codigo_cliente: "1177352",
        nombre: "VICTOR ALEXANDER TRUJILLO",
        direccion: "COLONIA SANTA LUCIA 1",
        lat: 13.8292279,
        lng: -89.422018
    },

    // ORDEN 59
    {
        id: "CAM-1206475",
        orden_bloque: 59,
        empresa: "CAM",
        tarjeta: "1206475",
        codigo_cliente: "1192006",
        nombre: "GONZALO GUTIERREZ",
        direccion: "CANTON SANTA LUCIA 2 ZONA POR CANCHONA",
        lat: 13.8282532,
        lng: -89.4220652
    },

    // ORDEN 60
    {
        id: "CAM-1209606",
        orden_bloque: 60,
        empresa: "CAM",
        tarjeta: "1209606",
        codigo_cliente: "1193921",
        nombre: "SANTOS MORENO",
        direccion: "COL. SANTA LUCIA ZONA 1",
        lat: null,
        lng: null
    },

    // ORDEN 61
    {
        id: "CAM-1194872",
        orden_bloque: 61,
        empresa: "CAM",
        tarjeta: "1194872",
        codigo_cliente: "1184892",
        nombre: "CECILIA MORENO",
        direccion: "COLONIA SANTA LUCIA CASA BLOCK CON TELA CICLON",
        lat: 13.8291647,
        lng: -89.4232862
    },

    // ORDEN 62
    {
        id: "CAM-1157663",
        orden_bloque: 62,
        empresa: "CAM",
        tarjeta: "1157663",
        codigo_cliente: "1149760",
        nombre: "EDWIN ROMERO",
        direccion: "CANTON SANTA LUCIA PRIMERA ZONA",
        lat: null,
        lng: null
    },

    // ORDEN 63
    {
        id: "CAM-1178532",
        orden_bloque: 63,
        empresa: "CAM",
        tarjeta: "1178532",
        codigo_cliente: "1169500",
        nombre: "IRSA SARAI FLORES",
        direccion: "COLONIA EL COCAL POR CANCHA DE ARENA ARCE",
        lat: 13.8269999,
        lng: -89.4232967
    },

    // ORDEN 64
    {
        id: "CAM-1182241",
        orden_bloque: 64,
        empresa: "CAM",
        tarjeta: "1182241",
        codigo_cliente: "1173080",
        nombre: "ISAAC JACOBO FLORES",
        direccion: "COL. EL COCAL POR CANCHA ABAJO DE ESCUELA",
        lat: 13.8269635,
        lng: -89.4233027
    },

    // ORDEN 65
    {
        id: "CAM-1178539",
        orden_bloque: 65,
        empresa: "CAM",
        tarjeta: "1178539",
        codigo_cliente: "1169507",
        nombre: "FERNANDO JOSE HERNANDEZ",
        direccion: "LOT. EL COCAL POR CANCHA DE ARENA",
        lat: 13.8270001,
        lng: -89.4232986
    },

    // ORDEN 66
    {
        id: "CAM-1182240",
        orden_bloque: 66,
        empresa: "CAM",
        tarjeta: "1182240",
        codigo_cliente: "1173079",
        nombre: "ISABEL CASERES",
        direccion: "EL COCAL CALLE PPAL. CASA 10 ABAJO DE ESCUELA",
        lat: 13.8269966,
        lng: -89.4232965
    }
];


/*
|--------------------------------------------------------------------------
| CLIENTES PENDIENTES DE ASIGNAR ORDEN_BLOQUE
|--------------------------------------------------------------------------
| Estos tres clientes CAM no aparecen en el listado de bloques compartido.
| Se conservan aquí para ordenarlos posteriormente.
|--------------------------------------------------------------------------
*/

const clientesPendientesOrden = [

    {
        id: "CAM-1210658",
        empresa: "CAM",
        tarjeta: "1210658",
        codigo_cliente: "1194536",
        nombre: "MARIA CERRITOS",
        direccion: "CANTON SANTA ROSA FTE A MERCADITO TIENDA",
        lat: null,
        lng: null
    },

    {
        id: "CAM-1212554",
        empresa: "CAM",
        tarjeta: "1212554",
        codigo_cliente: "1195742",
        nombre: "IRMA GUADALUPE BONILLA",
        direccion: "CANTON SANTA LUCIA 2 ZONA POR LA LINEA",
        lat: null,
        lng: null
    },

    {
        id: "CAM-1211452",
        empresa: "CAM",
        tarjeta: "1211452",
        codigo_cliente: "1195054",
        nombre: "ESTER GALLARDO",
        direccion: "COLONIA LAS LOMAS PASAJE PAIMENTADO PUERTA NEGRA 3 PASAJE",
        lat: null,
        lng: null
    }

];


/*
|--------------------------------------------------------------------------
| LISTAS AUXILIARES
|--------------------------------------------------------------------------
*/

// Clientes que ya tienen coordenadas.
const clientesConCoordenadas = clientes.filter(cliente =>
    Number.isFinite(cliente.lat) &&
    Number.isFinite(cliente.lng)
);

// Clientes que todavía necesitan coordenadas.
const clientesSinCoordenadas = clientes.filter(cliente =>
    !Number.isFinite(cliente.lat) ||
    !Number.isFinite(cliente.lng)
);

// Clientes que tienen coordenadas y están pendientes de orden.
const pendientesOrdenConCoordenadas = clientesPendientesOrden.filter(cliente =>
    Number.isFinite(cliente.lat) &&
    Number.isFinite(cliente.lng)
);

// Exportación global para el navegador GPS.
window.clientes = clientes;
window.clientesPendientesOrden = clientesPendientesOrden;
window.clientesConCoordenadas = clientesConCoordenadas;
window.clientesSinCoordenadas = clientesSinCoordenadas;
