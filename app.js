// ============================================================================
// Dashboard Aktivitas Gempa Bumi Global (M >= 4.5)
// Sumber Data: USGS Earthquake Hazards Program (DATASET/4.5_month.csv)
// ============================================================================

const FALLBACK_DATA = [{"t":"2026-12-22T01:16:19","lat":51.813,"lon":160.247,"d":23.3,"m":4.9,"mt":"mb","p":"176 km SE of Vilyuchinsk, Russia"},{"t":"2026-12-21T20:47:04","lat":52.217,"lon":-175,"d":118.5,"m":5.5,"mt":"mb","p":"54 km W of Atka, Alaska"},{"t":"2026-12-21T18:55:31","lat":29.115,"lon":141.462,"d":54.1,"m":5.1,"mt":"mb","p":"Izu Islands, Japan region"},{"t":"2026-12-21T16:56:42","lat":-9.435,"lon":112.876,"d":35,"m":4.6,"mt":"mb","p":"136 km S of Dampit, Indonesia"},{"t":"2026-12-21T16:53:05","lat":-11.102,"lon":34.373,"d":10,"m":4.9,"mt":"mb","p":"28 km W of Liuli, Tanzania"},{"t":"2026-12-21T13:15:54","lat":38.96,"lon":141.907,"d":56.7,"m":4.5,"mt":"mb","p":"20 km SE of Ōfunato, Japan"},{"t":"2026-12-21T12:40:37","lat":38.866,"lon":43.677,"d":10,"m":5.3,"mt":"mb","p":"32 km ESE of Erciş, Turkey"},{"t":"2026-12-21T07:23:11","lat":-27.714,"lon":-65.532,"d":10,"m":5,"mt":"mb","p":"8 km NE of La Cocha, Argentina"},{"t":"2026-12-21T06:54:06","lat":36.17,"lon":140.581,"d":40.2,"m":4.6,"mt":"mb","p":"15 km S of Ōarai, Japan"},{"t":"2026-12-21T04:11:00","lat":-7.293,"lon":147.612,"d":46.9,"m":4.5,"mt":"mb","p":"85 km SSW of Finschhafen, Papua New Guinea"},{"t":"2026-12-21T01:48:45","lat":-17.842,"lon":-174.912,"d":205.1,"m":4.9,"mt":"mb","p":"132 km NW of Neiafu, Tonga"},{"t":"2026-12-21T00:06:19","lat":-0.074,"lon":-92.001,"d":10,"m":4.8,"mt":"mb","p":"150 km NW of Puerto Villamil, Ecuador"},{"t":"2026-12-20T14:41:03","lat":-23.265,"lon":-66.67,"d":203.3,"m":4.5,"mt":"mb","p":"101 km W of El Aguilar, Argentina"},{"t":"2026-12-20T14:37:03","lat":28.286,"lon":57.233,"d":10,"m":4.6,"mt":"mb","p":"117 km SSE of Kūh Sefīd, Iran"},{"t":"2026-12-20T13:09:25","lat":-17.619,"lon":-172.6,"d":10,"m":5.2,"mt":"mww","p":"185 km NE of Neiafu, Tonga"},{"t":"2026-12-20T10:40:22","lat":-5.248,"lon":146.334,"d":143.9,"m":4.7,"mt":"mb","p":"60 km E of Madang, Papua New Guinea"},{"t":"2026-12-20T09:44:15","lat":-43.957,"lon":-16.256,"d":10,"m":4.7,"mt":"mb","p":"southern Mid-Atlantic Ridge"},{"t":"2026-12-20T08:56:45","lat":45.951,"lon":-27.619,"d":10,"m":5.4,"mt":"mww","p":"northern Mid-Atlantic Ridge"},{"t":"2026-12-20T08:16:55","lat":0.512,"lon":126.098,"d":35,"m":4.9,"mt":"mb","p":"146 km WSW of Ternate, Indonesia"},{"t":"2026-12-20T08:01:10","lat":-36.196,"lon":-100.359,"d":10,"m":4.9,"mt":"mb","p":"southeast of Easter Island"},{"t":"2026-12-20T05:48:14","lat":12.482,"lon":-87.114,"d":123.4,"m":4.9,"mt":"mww","p":"6 km E of Corinto, Nicaragua"},{"t":"2026-12-20T04:49:09","lat":-5.368,"lon":130.377,"d":73.3,"m":4.6,"mt":"mb","p":"264 km W of Tual, Indonesia"},{"t":"2026-12-20T04:03:16","lat":-31.17,"lon":58.518,"d":10,"m":4.7,"mt":"mb","p":"Southwest Indian Ridge"},{"t":"2026-12-20T04:01:03","lat":-31.247,"lon":58.495,"d":10,"m":4.9,"mt":"mww","p":"Southwest Indian Ridge"},{"t":"2026-12-20T03:54:51","lat":32.056,"lon":48.291,"d":10,"m":4.5,"mt":"mb","p":"15 km SSE of Shūsh, Iran"},{"t":"2026-12-20T01:00:18","lat":-60.929,"lon":-23.228,"d":10,"m":5.8,"mt":"mww","p":"South Sandwich Islands region"},{"t":"2026-12-20T00:32:44","lat":19.867,"lon":-76.614,"d":10,"m":4.8,"mt":"mww","p":"43 km S of Guisa, Cuba"},{"t":"2026-12-19T22:17:53","lat":-18.124,"lon":167.955,"d":35,"m":4.7,"mt":"mb","p":"57 km SW of Port-Vila, Vanuatu"},{"t":"2026-12-19T21:56:15","lat":-11.629,"lon":166.098,"d":75,"m":4.5,"mt":"mb","p":"105 km SSE of Lata, Solomon Islands"},{"t":"2026-12-19T21:36:22","lat":38.91,"lon":43.726,"d":10,"m":5.8,"mt":"mww","p":"34 km ESE of Erciş, Turkey"},{"t":"2026-12-19T20:53:19","lat":49.168,"lon":155.168,"d":62,"m":4.7,"mt":"mb","p":"181 km SSW of Severo-Kuril’sk, Russia"},{"t":"2026-12-19T18:29:59","lat":-29.016,"lon":-178.697,"d":213.8,"m":4.5,"mt":"mb","p":"Kermadec Islands, New Zealand"},{"t":"2026-12-19T14:43:33","lat":-18.109,"lon":-177.9,"d":525.2,"m":4.9,"mt":"mb","p":"294 km E of Levuka, Fiji"},{"t":"2026-12-19T14:13:58","lat":36.46,"lon":70.894,"d":210.6,"m":4.5,"mt":"mb","p":"45 km S of Jurm, Afghanistan"},{"t":"2026-12-19T08:30:45","lat":36.276,"lon":26.696,"d":127.9,"m":4.6,"mt":"mb","p":"43 km SE of Astypálaia, Greece"},{"t":"2026-12-19T08:22:59","lat":-6.181,"lon":151.54,"d":10,"m":4.5,"mt":"mb","p":"170 km ESE of Kimbe, Papua New Guinea"},{"t":"2026-12-19T06:03:01","lat":-5.059,"lon":130.419,"d":10,"m":5.7,"mt":"mww","p":"252 km SE of Masohi, Indonesia"},{"t":"2026-12-19T05:42:53","lat":13.948,"lon":-91.702,"d":35,"m":4.5,"mt":"mb","p":"44 km SSE of Champerico, Guatemala"},{"t":"2026-12-19T04:56:46","lat":13.781,"lon":-91.913,"d":35,"m":5.5,"mt":"mww","p":"56 km S of Champerico, Guatemala"},{"t":"2026-12-19T04:12:31","lat":13.894,"lon":-91.824,"d":35,"m":5.3,"mt":"mww","p":"45 km SSE of Champerico, Guatemala"},{"t":"2026-12-19T04:00:35","lat":16.9,"lon":95.661,"d":10,"m":4.6,"mt":"mb","p":"16 km S of Nyaungdon, Burma (Myanmar)"},{"t":"2026-12-18T23:21:32","lat":34.948,"lon":69,"d":10,"m":4.9,"mt":"mb","p":"17 km WSW of Charikar, Afghanistan"},{"t":"2026-12-18T23:00:13","lat":1.07,"lon":-26.43,"d":10,"m":5,"mt":"mb","p":"central Mid-Atlantic Ridge"},{"t":"2026-12-18T22:38:17","lat":-23.193,"lon":-66.665,"d":202.8,"m":5.1,"mt":"mb","p":"100 km W of El Aguilar, Argentina"},{"t":"2026-12-18T22:28:12","lat":17.409,"lon":145.958,"d":112.6,"m":5.6,"mt":"mb","p":"244 km N of Saipan, Northern Mariana Islands"},{"t":"2026-12-18T22:11:23","lat":14.553,"lon":-92.927,"d":86.1,"m":5,"mt":"mww","p":"57 km WSW of Puerto Madero, Mexico"},{"t":"2026-12-18T22:05:27","lat":13.931,"lon":-93.224,"d":10,"m":4.5,"mt":"mb","p":"123 km SW of Puerto Madero, Mexico"},{"t":"2026-12-18T20:02:02","lat":-7.356,"lon":105.42,"d":18.3,"m":4.6,"mt":"mb","p":"117 km SSW of Labuan, Indonesia"},{"t":"2026-12-18T19:42:55","lat":0.775,"lon":-26.541,"d":10,"m":5.5,"mt":"mww","p":"central Mid-Atlantic Ridge"},{"t":"2026-12-18T18:03:22","lat":0.256,"lon":121.986,"d":193.3,"m":4.5,"mt":"mb","p":"123 km WSW of Gorontalo, Indonesia"},{"t":"2026-12-18T14:24:18","lat":-23.836,"lon":-67.104,"d":179.3,"m":4.5,"mt":"mb","p":"90 km WNW of San Antonio de los Cobres, Argentina"},{"t":"2026-12-18T14:20:33","lat":27.305,"lon":89.205,"d":10,"m":4.5,"mt":"mb","p":"11 km SW of Ha, Bhutan"},{"t":"2026-12-18T13:23:51","lat":-2.796,"lon":147.765,"d":10,"m":4.9,"mt":"mb","p":"100 km SSE of Lorengau, Papua New Guinea"},{"t":"2026-12-18T12:54:45","lat":44.026,"lon":147.608,"d":79.7,"m":7.1,"mt":"mww","p":"East of Hokkaido, Japan"},{"t":"2026-12-18T10:29:22","lat":-23.183,"lon":-67.831,"d":119.6,"m":4.5,"mt":"mb","p":"48 km SE of San Pedro de Atacama, Chile"},{"t":"2026-12-18T10:13:23","lat":-20.815,"lon":177.273,"d":10,"m":4.8,"mt":"mb","p":"296 km S of Sigatoka, Fiji"},{"t":"2026-12-18T08:57:58","lat":-12.354,"lon":165.71,"d":10,"m":4.9,"mt":"mb","p":"180 km S of Lata, Solomon Islands"},{"t":"2026-12-18T07:06:48","lat":-9.487,"lon":121.398,"d":104.5,"m":5.9,"mt":"mww","p":"76 km SSW of Ende, Indonesia"},{"t":"2026-12-18T06:52:10","lat":-24.316,"lon":-179.978,"d":523.5,"m":4.6,"mt":"mb","p":"south of the Fiji Islands"},{"t":"2026-12-18T04:21:35","lat":-10.264,"lon":161.043,"d":59.6,"m":4.8,"mt":"mb","p":"98 km WNW of Kirakira, Solomon Islands"},{"t":"2026-12-18T03:45:23","lat":59.365,"lon":163.956,"d":10,"m":5.2,"mt":"mww","p":"52 km ENE of Ossora, Russia"},{"t":"2026-12-18T03:11:21","lat":59.425,"lon":164.056,"d":10,"m":5.2,"mt":"mww","p":"59 km ENE of Ossora, Russia"},{"t":"2026-12-18T01:40:56","lat":-5.932,"lon":127.057,"d":10,"m":4.5,"mt":"mb","p":"277 km SSW of Ambon, Indonesia"},{"t":"2026-12-17T18:57:20","lat":-58.947,"lon":-25.636,"d":103.6,"m":4.8,"mt":"mb","p":"South Sandwich Islands region"},{"t":"2026-12-17T16:53:14","lat":27.964,"lon":139.624,"d":511.1,"m":4.5,"mt":"mb","p":"Bonin Islands, Japan region"},{"t":"2026-12-17T15:42:26","lat":-7.755,"lon":120.436,"d":10,"m":4.8,"mt":"mb","p":"94 km N of Ruteng, Indonesia"},{"t":"2026-12-17T14:36:57","lat":-7.887,"lon":120.36,"d":13.1,"m":5.1,"mt":"mb","p":"80 km N of Ruteng, Indonesia"},{"t":"2026-12-17T10:25:11","lat":53.716,"lon":-161.154,"d":10,"m":4.8,"mt":"mb","p":"167 km SSE of King Cove, Alaska"},{"t":"2026-12-17T09:27:56","lat":-15.777,"lon":-177.511,"d":419,"m":4.7,"mt":"mb","p":"174 km SSE of Alo, Wallis and Futuna"},{"t":"2026-12-17T08:18:47","lat":-52.726,"lon":25.778,"d":10,"m":5,"mt":"mb","p":"south of Africa"},{"t":"2026-12-16T23:36:59","lat":59.458,"lon":163.946,"d":10,"m":4.9,"mt":"mb","p":"55 km ENE of Ossora, Russia"},{"t":"2026-12-16T21:13:02","lat":52.354,"lon":178.2,"d":146,"m":5.7,"mt":"mww","p":"Rat Islands, Aleutian Islands, Alaska"},{"t":"2026-12-16T21:05:28","lat":59.508,"lon":163.954,"d":10,"m":4.6,"mt":"mb","p":"58 km ENE of Ossora, Russia"},{"t":"2026-12-16T20:49:27","lat":59.596,"lon":163.988,"d":10,"m":4.9,"mt":"mb","p":"64 km NE of Ossora, Russia"},{"t":"2026-12-16T17:27:26","lat":48.427,"lon":154.79,"d":62.8,"m":4.8,"mt":"mb","p":"268 km SSW of Severo-Kuril’sk, Russia"},{"t":"2026-12-16T11:51:36","lat":8.792,"lon":126.544,"d":10,"m":4.9,"mt":"mb","p":"27 km E of Marihatag, Philippines"},{"t":"2026-12-16T10:53:59","lat":-35.979,"lon":-100.741,"d":10,"m":5.2,"mt":"mww","p":"southeast of Easter Island"},{"t":"2026-12-16T10:45:38","lat":38.21,"lon":38.738,"d":10,"m":4.5,"mt":"mwr","p":"22 km NNE of Sincik, Turkey"},{"t":"2026-12-16T10:30:51","lat":-7.95,"lon":154.738,"d":10,"m":4.5,"mt":"mb","p":"198 km SSW of Panguna, Papua New Guinea"},{"t":"2026-12-16T09:47:06","lat":48.47,"lon":154.326,"d":82,"m":5,"mt":"mb","p":"277 km SSW of Severo-Kuril’sk, Russia"},{"t":"2026-12-16T08:09:02","lat":-5.551,"lon":150.168,"d":106.6,"m":4.6,"mt":"mb","p":"3 km E of Kimbe, Papua New Guinea"},{"t":"2026-12-16T05:59:49","lat":14.994,"lon":-93.887,"d":47.6,"m":5.4,"mt":"mww","p":"91 km SW of El Palmarcito, Mexico"},{"t":"2026-12-16T04:53:17","lat":40.072,"lon":-29.559,"d":10,"m":5,"mt":"mb","p":"150 km ENE of Santa Cruz das Flores, Portugal"},{"t":"2026-12-16T02:43:53","lat":-8.417,"lon":-80.234,"d":35,"m":4.5,"mt":"mb","p":"120 km WSW of Santiago de Cao, Peru"},{"t":"2026-12-16T02:03:39","lat":-24.321,"lon":179.799,"d":532.1,"m":4.5,"mt":"mb","p":"south of the Fiji Islands"},{"t":"2026-12-16T01:00:48","lat":27.416,"lon":138.92,"d":567.1,"m":5.7,"mt":"mww","p":"Bonin Islands, Japan region"},{"t":"2026-12-15T22:23:24","lat":-10.709,"lon":166.031,"d":96.4,"m":4.5,"mt":"mb","p":"25 km E of Lata, Solomon Islands"},{"t":"2026-12-15T20:50:55","lat":51.835,"lon":-170.815,"d":10,"m":4.6,"mt":"mb","p":"181 km SW of Nikolski, Alaska"},{"t":"2026-12-15T19:23:08","lat":2.641,"lon":127.136,"d":78.9,"m":4.6,"mt":"mb","p":"140 km NW of Tobelo, Indonesia"},{"t":"2026-12-15T19:12:27","lat":-15.924,"lon":167.218,"d":34.1,"m":5.3,"mt":"mww","p":"24 km NW of Norsup, Vanuatu"},{"t":"2026-12-15T18:54:11","lat":39.688,"lon":74.166,"d":10,"m":4.7,"mt":"mb","p":"92 km SE of Gul’cha, Kyrgyzstan"},{"t":"2026-12-15T17:52:06","lat":28.599,"lon":142.626,"d":10,"m":4.8,"mt":"mww","p":"Bonin Islands, Japan region"},{"t":"2026-12-15T17:50:56","lat":-20.741,"lon":-62.957,"d":556.1,"m":4.5,"mt":"mb","p":"48 km SE of Boyuibe, Bolivia"},{"t":"2026-12-15T15:26:45","lat":35.29,"lon":23.246,"d":48.9,"m":4.5,"mt":"mb","p":"40 km W of Palaióchora, Greece"},{"t":"2026-12-15T14:11:57","lat":-60.212,"lon":-27.318,"d":113.7,"m":5.2,"mt":"mb","p":"South Sandwich Islands region"},{"t":"2026-12-15T14:05:26","lat":-6.289,"lon":102.296,"d":10,"m":4.9,"mt":"mb","p":"271 km SSW of Pagar Alam, Indonesia"},{"t":"2026-12-15T13:11:51","lat":5.649,"lon":125.407,"d":53.6,"m":4.9,"mt":"mb","p":"3 km WNW of Nuing, Philippines"},{"t":"2026-12-15T13:01:21","lat":5.446,"lon":125.427,"d":10.8,"m":4.7,"mt":"mb","p":"6 km NW of Sarangani, Philippines"},{"t":"2026-12-15T08:08:11","lat":59.254,"lon":163.916,"d":27.7,"m":4.8,"mt":"mb","p":"48 km E of Ossora, Russia"},{"t":"2026-12-15T06:43:48","lat":-22.982,"lon":-66.608,"d":235.3,"m":4.6,"mt":"mb","p":"97 km WSW of Abra Pampa, Argentina"},{"t":"2026-12-15T06:21:57","lat":59.38,"lon":163.955,"d":10,"m":5.3,"mt":"mww","p":"52 km ENE of Ossora, Russia"},{"t":"2026-12-15T05:15:06","lat":1.299,"lon":126.378,"d":39.5,"m":4.7,"mt":"mb","p":"125 km WNW of Ternate, Indonesia"},{"t":"2026-12-15T02:54:13","lat":59.31,"lon":164.265,"d":10,"m":4.8,"mt":"mb","p":"68 km E of Ossora, Russia"},{"t":"2026-12-15T02:25:40","lat":5.406,"lon":125.333,"d":77.8,"m":4.7,"mt":"mb","p":"14 km W of Sarangani, Philippines"},{"t":"2026-12-15T02:19:59","lat":26.175,"lon":129.684,"d":10,"m":4.7,"mt":"mww","p":"161 km ESE of Taira, Japan"},{"t":"2026-12-14T23:16:15","lat":-18.159,"lon":-177.917,"d":576.1,"m":4.5,"mt":"mb","p":"292 km E of Levuka, Fiji"},{"t":"2026-12-14T21:54:24","lat":51.649,"lon":176.657,"d":10,"m":4.6,"mt":"mb","p":"271 km ESE of Attu Station, Alaska"},{"t":"2026-12-14T21:03:25","lat":-28.63,"lon":74.141,"d":10,"m":4.8,"mt":"mb","p":"Mid-Indian Ridge"},{"t":"2026-12-14T20:42:22","lat":44.188,"lon":152.755,"d":10,"m":4.5,"mt":"mb","p":"east of the Kuril Islands"},{"t":"2026-12-14T16:20:51","lat":19.678,"lon":146.104,"d":62.4,"m":4.6,"mt":"mb","p":"Mariana Islands region"},{"t":"2026-12-14T14:53:24","lat":52.29,"lon":159.511,"d":47.5,"m":5.2,"mt":"mww","p":"103 km SE of Vilyuchinsk, Russia"},{"t":"2026-12-14T11:06:45","lat":-8.21,"lon":118.591,"d":10,"m":4.6,"mt":"mb","p":"31 km NNW of Bima, Indonesia"},{"t":"2026-12-14T10:08:23","lat":59.407,"lon":163.827,"d":10,"m":5.7,"mt":"mww","p":"46 km ENE of Ossora, Russia"},{"t":"2026-12-14T09:00:38","lat":0.386,"lon":67.232,"d":10,"m":4.8,"mt":"mb","p":"Carlsberg Ridge"},{"t":"2026-12-14T08:56:37","lat":33.258,"lon":140.837,"d":52.9,"m":4.8,"mt":"mb","p":"211 km SSE of Tateyama, Japan"},{"t":"2026-12-14T08:49:49","lat":-30.632,"lon":-67.947,"d":10,"m":4.6,"mt":"mb","p":"45 km W of San Agustín de Valle Fértil, Argentina"},{"t":"2026-12-14T07:01:52","lat":28.341,"lon":128.092,"d":142.7,"m":4.5,"mt":"mb","p":"98 km NW of Amagi, Japan"},{"t":"2026-12-14T06:41:29","lat":-23.966,"lon":37.704,"d":10,"m":4.9,"mt":"mb","p":"236 km E of Inhambane, Mozambique"},{"t":"2026-12-14T04:55:58","lat":-7.576,"lon":156.015,"d":95.5,"m":5.1,"mt":"mb","p":"108 km WNW of Gizo, Solomon Islands"},{"t":"2026-12-14T03:07:57","lat":-60.339,"lon":-25.096,"d":10,"m":4.9,"mt":"mb","p":"South Sandwich Islands region"},{"t":"2026-12-14T02:09:23","lat":-15.752,"lon":-173.088,"d":10,"m":5.1,"mt":"mb","p":"79 km ENE of Hihifo, Tonga"},{"t":"2026-12-13T22:09:50","lat":16.248,"lon":-96.469,"d":10,"m":5.1,"mt":"mww","p":"5 km NE of San Andrés Paxtlán, Mexico"},{"t":"2026-12-13T22:03:36","lat":13.029,"lon":124.342,"d":77,"m":4.5,"mt":"mb","p":"22 km ENE of Bagacay, Philippines"},{"t":"2026-12-13T21:13:20","lat":35.833,"lon":105.388,"d":10,"m":5.4,"mt":"mww","p":"75 km ENE of Dingxi, China"},{"t":"2026-12-13T19:45:44","lat":51.745,"lon":176.663,"d":10,"m":5.4,"mt":"mww","p":"266 km ESE of Attu Station, Alaska"},{"t":"2026-12-13T18:15:12","lat":-6.188,"lon":151.28,"d":10,"m":5.1,"mt":"mb","p":"144 km ESE of Kimbe, Papua New Guinea"},{"t":"2026-12-13T17:13:02","lat":-21.274,"lon":-176.743,"d":232.8,"m":4.8,"mt":"mb","p":"150 km W of Houma, Tonga"},{"t":"2026-12-13T16:53:55","lat":39.461,"lon":141.713,"d":66.1,"m":4.7,"mt":"mb","p":"19 km WNW of Ōtsuchi, Japan"},{"t":"2026-12-13T13:27:12","lat":38.915,"lon":14.583,"d":299.1,"m":4.7,"mt":"mb","p":"43 km NNW of Malfa, Italy"},{"t":"2026-12-13T13:06:26","lat":-6.551,"lon":128.169,"d":304.5,"m":4.5,"mt":"mb","p":"253 km NNE of Lospalos, Timor Leste"},{"t":"2026-12-13T12:41:11","lat":-30.668,"lon":-71.44,"d":58.1,"m":4.6,"mt":"mb","p":"24 km WSW of Ovalle, Chile"},{"t":"2026-12-13T10:34:46","lat":13.856,"lon":-92.98,"d":10,"m":4.5,"mt":"mb","p":"110 km SW of Brisas Barra de Suchiate, Mexico"},{"t":"2026-12-13T08:55:31","lat":13.09,"lon":146.794,"d":10,"m":5,"mt":"mb","p":"212 km ESE of Yigo Village, Guam"},{"t":"2026-12-13T08:39:06","lat":-10.824,"lon":165.693,"d":10,"m":5.1,"mt":"mb","p":"15 km SW of Lata, Solomon Islands"},{"t":"2026-12-13T07:52:48","lat":12.857,"lon":144.251,"d":7,"m":4.6,"mt":"mb","p":"64 km SW of Merizo Village, Guam"},{"t":"2026-12-13T06:06:38","lat":-3.883,"lon":129.231,"d":111.8,"m":4.5,"mt":"mb","p":"69 km SSE of Amahai, Indonesia"},{"t":"2026-12-13T04:16:00","lat":8.372,"lon":127.279,"d":10,"m":4.6,"mt":"mb","p":"96 km ENE of Barcelona, Philippines"},{"t":"2026-12-13T01:51:55","lat":-6.381,"lon":143.552,"d":10,"m":4.9,"mt":"mb","p":"28 km SSW of Mendi, Papua New Guinea"},{"t":"2026-12-13T01:15:54","lat":21.783,"lon":143.99,"d":150.1,"m":5,"mt":"mb","p":"Mariana Islands region"},{"t":"2026-12-13T00:32:25","lat":-21.145,"lon":-68.596,"d":137.1,"m":4.5,"mt":"mb","p":"36 km WNW of Ollagüe, Chile"},{"t":"2026-12-12T21:52:03","lat":-25.476,"lon":179.703,"d":504,"m":5,"mt":"mb","p":"south of the Fiji Islands"},{"t":"2026-12-12T21:22:29","lat":52.293,"lon":-170.511,"d":50.9,"m":4.8,"mt":"mwr","p":"132 km WSW of Nikolski, Alaska"},{"t":"2026-12-12T20:37:54","lat":-6.418,"lon":155.125,"d":124.7,"m":4.9,"mt":"mb","p":"41 km WSW of Panguna, Papua New Guinea"},{"t":"2026-12-12T19:38:47","lat":-1.166,"lon":138.684,"d":10,"m":4.5,"mt":"mb","p":"268 km NW of Abepura, Indonesia"},{"t":"2026-12-12T16:57:42","lat":43.318,"lon":146.82,"d":51.4,"m":4.6,"mt":"mb","p":"54 km S of Shikotan, Russia"},{"t":"2026-12-12T16:47:48","lat":-59.016,"lon":148.75,"d":10,"m":4.5,"mt":"mb","p":"west of Macquarie Island"},{"t":"2026-12-12T16:16:23","lat":-6.954,"lon":126.96,"d":389,"m":4.5,"mt":"mb","p":"173 km N of Lospalos, Timor Leste"},{"t":"2026-12-12T15:35:22","lat":-19.63,"lon":-176.236,"d":272.1,"m":4.9,"mt":"mb","p":"196 km NNW of Houma, Tonga"},{"t":"2026-12-12T14:02:35","lat":58.908,"lon":-31.224,"d":10,"m":4.8,"mt":"mww","p":"Reykjanes Ridge"},{"t":"2026-12-12T13:44:20","lat":58.861,"lon":-30.891,"d":10,"m":4.8,"mt":"mww","p":"Reykjanes Ridge"},{"t":"2026-12-12T13:09:09","lat":58.918,"lon":-30.82,"d":10,"m":5.2,"mt":"mww","p":"Reykjanes Ridge"},{"t":"2026-12-12T11:20:38","lat":2.751,"lon":126.663,"d":37.4,"m":5.5,"mt":"mb","p":"187 km NW of Tobelo, Indonesia"},{"t":"2026-12-12T11:17:21","lat":-10.838,"lon":41.379,"d":10,"m":5.2,"mt":"mb","p":"124 km ESE of Madimba, Tanzania"},{"t":"2026-12-12T09:27:47","lat":5.496,"lon":125.45,"d":204.4,"m":5,"mt":"mww","p":"9 km SSE of Bukid, Philippines"},{"t":"2026-12-12T08:17:36","lat":2.708,"lon":126.719,"d":46.6,"m":4.6,"mt":"mb","p":"179 km NW of Tobelo, Indonesia"},{"t":"2026-12-12T07:59:20","lat":15.835,"lon":-94.057,"d":81.9,"m":4.8,"mt":"mww","p":"29 km SW of San Luqueño, Mexico"},{"t":"2026-12-12T07:01:24","lat":39.534,"lon":49.362,"d":38.5,"m":4.7,"mt":"mb","p":"16 km NE of Severo-Vostotchnyi Bank, Azerbaijan"},{"t":"2026-12-12T03:25:35","lat":-9.706,"lon":107.961,"d":10,"m":4.6,"mt":"mb","p":"247 km SSW of Cilacap, Indonesia"},{"t":"2026-12-12T01:20:31","lat":2.74,"lon":126.757,"d":35,"m":5,"mt":"mb","p":"178 km NW of Tobelo, Indonesia"},{"t":"2026-12-12T00:38:23","lat":-20.142,"lon":66.53,"d":10,"m":4.7,"mt":"mb","p":"Mauritius - Reunion region"},{"t":"2026-12-11T19:02:14","lat":-20.854,"lon":169.231,"d":35,"m":4.7,"mt":"mb","p":"145 km S of Isangel, Vanuatu"},{"t":"2026-12-11T16:24:55","lat":4.373,"lon":125.827,"d":88.8,"m":4.9,"mt":"mb","p":"120 km SSE of Sarangani, Philippines"},{"t":"2026-12-11T15:53:29","lat":37.241,"lon":142.186,"d":29.6,"m":5,"mt":"mww","p":"104 km E of Tomioka, Japan"},{"t":"2026-12-11T14:39:56","lat":-19.185,"lon":-67.607,"d":208.3,"m":4.6,"mt":"mb","p":"93 km WSW of Challapata, Bolivia"},{"t":"2026-12-11T13:38:50","lat":-23.142,"lon":179.015,"d":557.6,"m":4.5,"mt":"mb","p":"south of the Fiji Islands"},{"t":"2026-12-11T13:20:00","lat":51.634,"lon":179.936,"d":10,"m":5.1,"mt":"mb","p":"238 km W of Adak, Alaska"},{"t":"2026-12-11T12:58:22","lat":41.664,"lon":141.998,"d":89,"m":5,"mt":"mb","p":"77 km ENE of Mutsu, Japan"},{"t":"2026-12-11T07:40:24","lat":38.539,"lon":142.102,"d":53.4,"m":4.8,"mt":"mb","p":"57 km E of Onagawa Chō, Japan"},{"t":"2026-12-11T05:46:54","lat":28.466,"lon":94.529,"d":10,"m":4.8,"mt":"mb","p":"16 km ESE of Shi Yomi, India"},{"t":"2026-12-11T05:00:44","lat":65.228,"lon":-149.4,"d":5,"m":5.2,"mt":"ml","p":"8 km NNW of Minto, Alaska"},{"t":"2026-12-11T03:11:20","lat":-23.856,"lon":179.38,"d":601.7,"m":4.6,"mt":"mb","p":"south of the Fiji Islands"},{"t":"2026-12-11T02:17:07","lat":-7.038,"lon":155.35,"d":35,"m":5,"mt":"mb","p":"81 km S of Panguna, Papua New Guinea"},{"t":"2026-12-11T01:44:32","lat":46.233,"lon":153.209,"d":10,"m":4.5,"mt":"mb","p":"Kuril Islands"},{"t":"2026-12-10T21:21:23","lat":10.668,"lon":-66.717,"d":10,"m":4.6,"mt":"mb","p":"16 km ENE of Caraballeda, Venezuela"},{"t":"2026-12-10T18:01:12","lat":33.824,"lon":82.421,"d":10,"m":4.7,"mt":"mb","p":"296 km S of Aqqan, China"},{"t":"2026-12-10T16:56:48","lat":-23.968,"lon":-66.682,"d":201.4,"m":4.7,"mt":"mb","p":"46 km NW of San Antonio de los Cobres, Argentina"},{"t":"2026-12-10T16:22:13","lat":-7.949,"lon":130.366,"d":10,"m":5.1,"mt":"mb","p":"Pulau Pulau Tanimbar, Indonesia"},{"t":"2026-12-10T13:16:31","lat":-3.399,"lon":-77.585,"d":10,"m":4.9,"mt":"mb","p":"110 km E of Gualaquiza, Ecuador"},{"t":"2026-12-10T11:04:38","lat":-18.897,"lon":-178.083,"d":505,"m":4.5,"mt":"mb","p":"289 km ESE of Levuka, Fiji"},{"t":"2026-12-10T07:42:29","lat":-2.3,"lon":138.959,"d":43,"m":4.5,"mt":"mb","p":"188 km W of Abepura, Indonesia"},{"t":"2026-12-10T07:39:42","lat":51.565,"lon":176.549,"d":10,"m":4.9,"mt":"mb","p":"270 km ESE of Attu Station, Alaska"},{"t":"2026-12-10T05:09:47","lat":-13.789,"lon":165.428,"d":10,"m":4.9,"mt":"mww","p":"225 km NW of Port-Olry, Vanuatu"},{"t":"2026-12-10T02:56:47","lat":5.105,"lon":95.693,"d":10,"m":4.5,"mt":"mb","p":"42 km SW of Sigli, Indonesia"},{"t":"2026-12-10T02:07:37","lat":-15.495,"lon":-174.828,"d":273,"m":5.1,"mt":"mb","p":"121 km WNW of Hihifo, Tonga"},{"t":"2026-12-10T00:17:23","lat":35.405,"lon":23.742,"d":10,"m":4.5,"mt":"mb","p":"12 km SE of Kíssamos, Greece"},{"t":"2026-12-09T23:45:49","lat":-30.199,"lon":-177.492,"d":10,"m":5,"mt":"mb","p":"Kermadec Islands, New Zealand"},{"t":"2026-12-09T22:28:35","lat":4.987,"lon":-77.898,"d":10,"m":4.5,"mt":"mb","p":"59 km W of Pizarro, Colombia"},{"t":"2026-12-09T21:41:44","lat":-5.84,"lon":150.085,"d":97.3,"m":5.1,"mt":"mww","p":"32 km S of Kimbe, Papua New Guinea"},{"t":"2026-12-09T20:21:12","lat":-16.742,"lon":167.058,"d":10,"m":4.6,"mt":"mb","p":"80 km SSW of Lakatoro, Vanuatu"},{"t":"2026-12-09T18:01:23","lat":-8.591,"lon":111.498,"d":64.4,"m":5,"mt":"mb","p":"61 km SSW of Trenggalek, Indonesia"},{"t":"2026-12-09T17:56:56","lat":51.47,"lon":177.024,"d":17,"m":4.6,"mt":"mb","p":"Rat Islands, Aleutian Islands, Alaska"},{"t":"2026-12-09T17:32:00","lat":25.202,"lon":95.096,"d":106.6,"m":4.6,"mt":"mb","p":"79 km SE of Phek, India"},{"t":"2026-12-09T16:47:26","lat":-22.368,"lon":171.076,"d":86.9,"m":4.5,"mt":"mb","p":"southeast of the Loyalty Islands"},{"t":"2026-12-09T16:07:04","lat":-31.255,"lon":-69.199,"d":117.5,"m":4.5,"mt":"mb","p":"22 km ENE of Calingasta, Argentina"},{"t":"2026-12-09T14:49:05","lat":-48.876,"lon":123.712,"d":10,"m":5.9,"mt":"mww","p":"western Indian-Antarctic Ridge"},{"t":"2026-12-09T14:26:08","lat":-25.333,"lon":179.93,"d":510,"m":4.5,"mt":"mb","p":"south of the Fiji Islands"},{"t":"2026-12-09T12:03:12","lat":-6.379,"lon":104.523,"d":38.1,"m":4.5,"mt":"mb","p":"133 km SW of Bandar Lampung, Indonesia"},{"t":"2026-12-09T11:10:11","lat":38.442,"lon":75.314,"d":145,"m":4.5,"mt":"mb","p":"121 km ENE of Murghob, Tajikistan"},{"t":"2026-12-09T11:07:18","lat":3.824,"lon":122.909,"d":544.1,"m":5.3,"mt":"mb","p":"268 km SSE of Tabiauan, Philippines"},{"t":"2026-12-09T09:54:55","lat":-6.071,"lon":131.425,"d":35,"m":4.6,"mt":"mb","p":"154 km WSW of Tual, Indonesia"},{"t":"2026-12-09T09:08:54","lat":-6.929,"lon":146.902,"d":24.3,"m":5.1,"mt":"mww","p":"25 km SSW of Lae, Papua New Guinea"},{"t":"2026-12-09T07:08:28","lat":50.363,"lon":90.603,"d":10,"m":4.5,"mt":"mb","p":"11 km E of Mugur-Aksy, Russia"},{"t":"2026-12-09T04:04:00","lat":10.954,"lon":-62.375,"d":108.5,"m":4.6,"mt":"mb","p":"42 km NNW of Güiria, Venezuela"},{"t":"2026-12-08T22:13:50","lat":51.468,"lon":176.486,"d":10,"m":5.1,"mt":"mww","p":"272 km SE of Attu Station, Alaska"},{"t":"2026-12-08T21:06:21","lat":-2.549,"lon":68.46,"d":10,"m":4.5,"mt":"mb","p":"Carlsberg Ridge"},{"t":"2026-12-08T20:51:16","lat":-2.708,"lon":68.659,"d":10,"m":4.7,"mt":"mb","p":"Carlsberg Ridge"},{"t":"2026-12-08T20:10:09","lat":0.063,"lon":123.637,"d":159.5,"m":4.6,"mt":"mb","p":"82 km SE of Gorontalo, Indonesia"},{"t":"2026-12-08T14:06:51","lat":49.342,"lon":155.95,"d":51.1,"m":4.5,"mt":"mb","p":"148 km S of Severo-Kuril’sk, Russia"},{"t":"2026-12-08T11:59:43","lat":-20.714,"lon":-65.293,"d":325.1,"m":4.5,"mt":"mb","p":"11 km SW of Camargo, Bolivia"},{"t":"2026-12-08T11:07:27","lat":38.256,"lon":21.293,"d":10,"m":4.6,"mt":"mb","p":"17 km S of Neochórion, Greece"},{"t":"2026-12-08T05:55:57","lat":-7.522,"lon":128.076,"d":140.7,"m":5,"mt":"mb","p":"162 km NE of Lospalos, Timor Leste"},{"t":"2026-12-08T05:12:05","lat":-5.325,"lon":151.648,"d":66.7,"m":4.9,"mt":"mb","p":"128 km SSW of Kokopo, Papua New Guinea"},{"t":"2026-12-08T05:06:09","lat":-16.691,"lon":-173.408,"d":10,"m":4.6,"mt":"mb","p":"91 km SSE of Hihifo, Tonga"},{"t":"2026-12-08T04:18:11","lat":-12.398,"lon":166.98,"d":208.9,"m":4.9,"mt":"mb","p":"174 km NNW of Sola, Vanuatu"},{"t":"2026-12-08T01:28:51","lat":-17.15,"lon":-172.645,"d":10,"m":5,"mt":"mb","p":"180 km SE of Hihifo, Tonga"},{"t":"2026-12-08T01:03:45","lat":-8.338,"lon":116.715,"d":10,"m":5,"mt":"mww","p":"18 km NNE of Labuan Lombok, Indonesia"},{"t":"2026-12-07T15:23:20","lat":13.054,"lon":51.123,"d":10,"m":4.7,"mt":"mb","p":"126 km NNE of Caluula, Somalia"},{"t":"2026-12-07T14:34:34","lat":12.892,"lon":51.254,"d":10,"m":4.5,"mt":"mb","p":"114 km N of Bereeda, Somalia"},{"t":"2026-12-07T14:16:56","lat":13.096,"lon":51.099,"d":10,"m":4.5,"mt":"mb","p":"130 km NNE of Caluula, Somalia"},{"t":"2026-12-07T13:12:14","lat":-25.856,"lon":-68.852,"d":106.6,"m":5,"mt":"mww","p":"133 km ENE of Diego de Almagro, Chile"},{"t":"2026-12-07T12:22:31","lat":7.033,"lon":126.501,"d":149.8,"m":4.5,"mt":"mb","p":"6 km SE of Jovellar, Philippines"},{"t":"2026-12-07T12:14:08","lat":-5.574,"lon":146.534,"d":92.1,"m":4.7,"mt":"mb","p":"91 km ESE of Madang, Papua New Guinea"},{"t":"2026-12-07T11:08:53","lat":-14.003,"lon":165.789,"d":10,"m":4.9,"mt":"mb","p":"179 km NW of Port-Olry, Vanuatu"},{"t":"2026-12-07T07:10:25","lat":-0.104,"lon":123.104,"d":127.8,"m":4.6,"mt":"mb","p":"71 km S of Gorontalo, Indonesia"},{"t":"2026-12-07T05:57:10","lat":43.419,"lon":145.057,"d":113,"m":4.5,"mt":"mb","p":"15 km SSE of Nakashibetsu, Japan"},{"t":"2026-12-07T04:09:34","lat":-11.625,"lon":166.196,"d":35,"m":4.8,"mt":"mb","p":"108 km SSE of Lata, Solomon Islands"},{"t":"2026-12-07T03:00:27","lat":-18.018,"lon":-178.323,"d":571.2,"m":4.9,"mt":"mb","p":"249 km E of Levuka, Fiji"},{"t":"2026-12-07T01:08:45","lat":15.704,"lon":-91.877,"d":226.6,"m":5,"mt":"mww","p":"6 km WNW of Santa Ana Huista, Guatemala"},{"t":"2026-12-06T22:22:30","lat":13.578,"lon":125.656,"d":10,"m":4.6,"mt":"mb","p":"120 km NNE of Cabodiongan, Philippines"},{"t":"2026-12-06T19:50:08","lat":52.266,"lon":158.634,"d":75.9,"m":4.8,"mt":"mb","p":"75 km SSE of Vilyuchinsk, Russia"},{"t":"2026-12-06T19:26:31","lat":43.215,"lon":90.657,"d":10,"m":4.9,"mt":"mb","p":"123 km ENE of Turpan, China"},{"t":"2026-12-06T18:31:24","lat":2.126,"lon":-99.14,"d":10,"m":5,"mt":"mb","p":"west of the Galapagos Islands"},{"t":"2026-12-06T17:33:57","lat":-10.331,"lon":122.715,"d":55.6,"m":5.2,"mt":"mb","p":"57 km NW of Baa, Indonesia"},{"t":"2026-12-06T16:17:48","lat":-64.835,"lon":-61.988,"d":10,"m":4.7,"mt":"mb","p":"Antarctic Peninsula"},{"t":"2026-12-06T13:50:43","lat":-8.745,"lon":124.202,"d":119,"m":4.6,"mt":"mb","p":"54 km NNW of Pante Makasar, Timor Leste"},{"t":"2026-12-06T13:24:50","lat":51.646,"lon":176.57,"d":10,"m":4.7,"mt":"mb","p":"266 km ESE of Attu Station, Alaska"},{"t":"2026-12-06T12:47:38","lat":-22.087,"lon":170.294,"d":10,"m":5.2,"mt":"mww","p":"256 km ESE of Tadine, New Caledonia"},{"t":"2026-12-06T12:21:33","lat":-9.864,"lon":154.161,"d":10,"m":5.5,"mt":"mww","p":"D\u0027Entrecasteaux Islands region"},{"t":"2026-12-06T12:17:47","lat":-10.021,"lon":154.316,"d":10,"m":4.8,"mt":"mb","p":"D\u0027Entrecasteaux Islands region"},{"t":"2026-12-06T11:40:28","lat":-9.756,"lon":154.465,"d":10,"m":4.9,"mt":"mb","p":"D\u0027Entrecasteaux Islands region"},{"t":"2026-12-06T10:00:05","lat":-21.845,"lon":-179.818,"d":578.1,"m":4.8,"mt":"mb","p":"Fiji region"},{"t":"2026-12-06T09:12:24","lat":-9.867,"lon":154.831,"d":10,"m":4.6,"mt":"mb","p":"294 km SW of Gizo, Solomon Islands"},{"t":"2026-12-06T07:15:48","lat":-7.588,"lon":126.371,"d":10.1,"m":4.5,"mt":"mb","p":"98 km N of Baukau, Timor Leste"},{"t":"2026-12-06T06:03:18","lat":-6.085,"lon":113.077,"d":574.4,"m":5.6,"mt":"mww","p":"112 km NNE of Bangkalan, Indonesia"},{"t":"2026-12-05T22:23:45","lat":0.052,"lon":123.756,"d":115.8,"m":4.5,"mt":"mb","p":"87 km WSW of Modisi, Indonesia"},{"t":"2026-12-05T21:55:39","lat":-7.991,"lon":-75.535,"d":10,"m":4.7,"mt":"mb","p":"92 km SW of Contamana, Peru"},{"t":"2026-12-05T21:36:56","lat":-37.254,"lon":47.803,"d":10,"m":4.7,"mt":"mb","p":"Southwest Indian Ridge"},{"t":"2026-12-05T20:28:38","lat":29.313,"lon":129.992,"d":74.4,"m":4.6,"mt":"mb","p":"103 km NNE of Tatsugō, Japan"},{"t":"2026-12-05T19:22:37","lat":-32.315,"lon":-178.241,"d":10,"m":4.8,"mt":"mb","p":"south of the Kermadec Islands"},{"t":"2026-12-05T15:45:13","lat":54.05,"lon":159.269,"d":132.3,"m":4.5,"mt":"mb","p":"83 km SSE of Mil’kovo, Russia"},{"t":"2026-12-05T13:55:59","lat":50.957,"lon":157.585,"d":56.2,"m":4.9,"mt":"mb","p":"96 km SE of Ozernovskiy, Russia"},{"t":"2026-12-05T13:06:22","lat":3.416,"lon":126.269,"d":10,"m":4.8,"mt":"mb","p":"237 km SSE of Sarangani, Philippines"},{"t":"2026-12-05T12:46:55","lat":-21.602,"lon":-70.064,"d":76.3,"m":4.6,"mt":"mb","p":"55 km NNE of Tocopilla, Chile"},{"t":"2026-12-05T10:40:51","lat":15.9,"lon":-94.888,"d":50.5,"m":4.7,"mt":"mb","p":"35 km SSE of San Mateo del Mar, Mexico"},{"t":"2026-12-05T10:23:40","lat":-59.379,"lon":-24.517,"d":10,"m":4.6,"mt":"mb","p":"South Sandwich Islands region"},{"t":"2026-12-05T09:17:38","lat":-58.024,"lon":-25.849,"d":106.8,"m":4.7,"mt":"mb","p":"South Sandwich Islands region"},{"t":"2026-12-05T09:12:04","lat":-1.73,"lon":-78.129,"d":150.3,"m":4.5,"mt":"mb","p":"18 km W of Palora, Ecuador"},{"t":"2026-12-05T09:03:26","lat":6.327,"lon":126.227,"d":70.1,"m":4.5,"mt":"mb","p":"6 km SE of Pondaguitan, Philippines"},{"t":"2026-12-05T07:12:36","lat":49.408,"lon":156.184,"d":37,"m":4.5,"mt":"mb","p":"141 km S of Severo-Kuril’sk, Russia"},{"t":"2026-12-05T05:49:36","lat":-55.947,"lon":-124.044,"d":10,"m":6,"mt":"mww","p":"southern East Pacific Rise"},{"t":"2026-12-05T04:15:42","lat":-20.168,"lon":-173.719,"d":10,"m":4.9,"mt":"mb","p":"77 km ESE of Pangai, Tonga"},{"t":"2026-12-05T03:36:38","lat":-8.209,"lon":129.087,"d":10,"m":4.7,"mt":"mb","p":"232 km E of Lospalos, Timor Leste"},{"t":"2026-12-05T02:36:30","lat":49.993,"lon":155.904,"d":80.5,"m":4.5,"mt":"mb","p":"77 km SSW of Severo-Kuril’sk, Russia"},{"t":"2026-12-04T22:15:57","lat":-21.877,"lon":-179.649,"d":571,"m":6.4,"mt":"mww","p":"Fiji region"},{"t":"2026-12-04T21:37:49","lat":-6.642,"lon":106.1,"d":66.8,"m":4.5,"mt":"mb","p":"35 km SSW of Rangkasbitung, Indonesia"},{"t":"2026-12-04T18:30:30","lat":-43.831,"lon":41.571,"d":10,"m":5,"mt":"mb","p":"Prince Edward Islands region"},{"t":"2026-12-04T13:29:45","lat":-8.771,"lon":157.585,"d":10,"m":4.5,"mt":"mb","p":"110 km SE of Gizo, Solomon Islands"},{"t":"2026-12-04T12:47:24","lat":-10.521,"lon":164.778,"d":10,"m":5.3,"mt":"mww","p":"113 km WNW of Lata, Solomon Islands"},{"t":"2026-12-04T11:07:07","lat":-54.212,"lon":144.011,"d":10,"m":5.1,"mt":"mww","p":"west of Macquarie Island"},{"t":"2026-12-04T09:18:08","lat":-59.64,"lon":-23.931,"d":10,"m":4.9,"mt":"mb","p":"South Sandwich Islands region"},{"t":"2026-12-04T03:23:21","lat":52.782,"lon":-166.63,"d":17.5,"m":5.4,"mt":"mww","p":"121 km S of Unalaska, Alaska"},{"t":"2026-12-04T02:44:21","lat":-15.405,"lon":-172.824,"d":10,"m":4.8,"mt":"mb","p":"120 km ENE of Hihifo, Tonga"},{"t":"2026-12-03T21:37:55","lat":51.712,"lon":176.762,"d":10,"m":4.8,"mt":"mb","p":"274 km ESE of Attu Station, Alaska"},{"t":"2026-12-03T19:25:14","lat":-8.456,"lon":158.894,"d":94.2,"m":4.7,"mt":"mb","p":"84 km WSW of Buala, Solomon Islands"},{"t":"2026-12-03T18:07:36","lat":-41.804,"lon":88.424,"d":10,"m":4.8,"mt":"mb","p":"southeast Indian Ridge"},{"t":"2026-12-03T17:42:51","lat":7.373,"lon":-80.495,"d":10,"m":5,"mt":"mww","p":"6 km NW of Ave María, Panama"},{"t":"2026-12-03T16:03:11","lat":-17.2,"lon":-171.066,"d":10,"m":4.9,"mt":"mb","p":"Tonga region"},{"t":"2026-12-03T14:46:23","lat":45.537,"lon":-27.314,"d":10,"m":4.6,"mt":"mb","p":"northern Mid-Atlantic Ridge"},{"t":"2026-12-03T14:15:06","lat":45.658,"lon":-27.848,"d":10,"m":4.7,"mt":"mb","p":"northern Mid-Atlantic Ridge"},{"t":"2026-12-03T12:01:41","lat":40.915,"lon":34.259,"d":10,"m":5.4,"mt":"mww","p":"21 km ESE of Tosya, Turkey"},{"t":"2026-12-03T11:32:08","lat":-8.313,"lon":121.42,"d":10,"m":5.3,"mt":"mb","p":"64 km NNW of Ende, Indonesia"},{"t":"2026-12-03T10:59:48","lat":51.162,"lon":179.764,"d":18,"m":5.7,"mt":"mww","p":"262 km WSW of Adak, Alaska"},{"t":"2026-12-03T09:41:12","lat":14.195,"lon":-93.675,"d":10,"m":4.8,"mt":"mww","p":"147 km WSW of Puerto Madero, Mexico"},{"t":"2026-12-03T08:54:41","lat":21.39,"lon":145.367,"d":52.3,"m":4.9,"mt":"mb","p":"Mariana Islands region"},{"t":"2026-12-03T07:10:10","lat":-6.664,"lon":155.005,"d":33.2,"m":4.5,"mt":"mb","p":"65 km SW of Panguna, Papua New Guinea"},{"t":"2026-12-03T02:57:05","lat":-35.725,"lon":-102.704,"d":10,"m":5.6,"mt":"mww","p":"southeast of Easter Island"},{"t":"2026-12-03T02:21:26","lat":-20.635,"lon":149.35,"d":10,"m":4.9,"mt":"mww","p":"48 km NNE of Eimeo, Australia"},{"t":"2026-12-02T23:47:31","lat":-32.992,"lon":-179.78,"d":105.9,"m":4.5,"mt":"mb","p":"south of the Kermadec Islands"},{"t":"2026-12-02T21:47:41","lat":51.431,"lon":179.969,"d":10,"m":4.9,"mt":"mb","p":"240 km WSW of Adak, Alaska"},{"t":"2026-12-02T20:07:10","lat":2.981,"lon":126.811,"d":10,"m":5.4,"mt":"mb","p":"192 km NW of Tobelo, Indonesia"},{"t":"2026-12-02T19:05:44","lat":-22.718,"lon":-175.609,"d":35,"m":5.1,"mt":"mb","p":"166 km SSW of ‘Ohonua, Tonga"},{"t":"2026-12-02T18:20:21","lat":-32.3,"lon":-13.94,"d":10,"m":5.1,"mt":"mb","p":"southern Mid-Atlantic Ridge"},{"t":"2026-12-02T17:45:12","lat":8.677,"lon":-77.706,"d":10,"m":5,"mt":"mww","p":"30 km S of Mulatupo, Panama"},{"t":"2026-12-02T16:51:04","lat":-36.282,"lon":-97.51,"d":10,"m":5.1,"mt":"mww","p":"West Chile Rise"},{"t":"2026-12-02T15:59:37","lat":2.976,"lon":126.75,"d":35,"m":5.3,"mt":"mww","p":"196 km NW of Tobelo, Indonesia"},{"t":"2026-12-02T15:48:15","lat":13.842,"lon":145.286,"d":109.8,"m":4.5,"mt":"mb","p":"54 km NE of Yigo Village, Guam"},{"t":"2026-12-02T15:46:03","lat":62.367,"lon":-148.29,"d":51.7,"m":4.6,"mt":"ml","p":"64 km N of Chickaloon, Alaska"},{"t":"2026-12-02T14:13:33","lat":45.527,"lon":-27.547,"d":10,"m":4.6,"mt":"mb","p":"northern Mid-Atlantic Ridge"},{"t":"2026-12-02T13:17:45","lat":-0.602,"lon":99.921,"d":89.6,"m":5,"mt":"mww","p":"22 km W of Pariaman, Indonesia"},{"t":"2026-12-02T11:07:30","lat":50.369,"lon":156.491,"d":76.6,"m":5.2,"mt":"mww","p":"42 km SE of Severo-Kuril’sk, Russia"},{"t":"2026-12-02T10:33:21","lat":1.268,"lon":126.827,"d":81.6,"m":4.5,"mt":"mb","p":"81 km NW of Ternate, Indonesia"},{"t":"2026-12-02T10:30:25","lat":36.656,"lon":141.583,"d":35,"m":4.5,"mt":"mb","p":"75 km ESE of Kitaibaraki, Japan"},{"t":"2026-12-02T10:01:42","lat":45.405,"lon":150.79,"d":43.1,"m":5,"mt":"mww","p":"229 km E of Kuril’sk, Russia"},{"t":"2026-12-02T07:01:52","lat":-19.18,"lon":168.966,"d":157.1,"m":4.6,"mt":"mb","p":"51 km NW of Isangel, Vanuatu"},{"t":"2026-12-02T06:43:58","lat":51.002,"lon":179.829,"d":10,"m":4.5,"mt":"mb","p":"264 km WSW of Adak, Alaska"},{"t":"2026-12-02T06:28:36","lat":51.04,"lon":179.806,"d":10,"m":5.1,"mt":"mb","p":"264 km WSW of Adak, Alaska"},{"t":"2026-12-02T06:02:43","lat":-18.895,"lon":169.311,"d":243.2,"m":5.3,"mt":"mww","p":"71 km N of Isangel, Vanuatu"},{"t":"2026-12-02T05:09:15","lat":61.414,"lon":-150.122,"d":38.1,"m":4.8,"mt":"ml","p":"9 km NW of Point MacKenzie, Alaska"},{"t":"2026-12-02T04:10:44","lat":49.094,"lon":156.326,"d":23.2,"m":4.8,"mt":"mb","p":"176 km S of Severo-Kuril’sk, Russia"},{"t":"2026-12-02T03:18:48","lat":-10.328,"lon":161.439,"d":81.5,"m":4.6,"mt":"mb","p":"54 km WNW of Kirakira, Solomon Islands"},{"t":"2026-12-02T02:58:31","lat":45.354,"lon":149.831,"d":81.2,"m":4.7,"mt":"mb","p":"153 km E of Kuril’sk, Russia"},{"t":"2026-12-02T02:57:25","lat":59.243,"lon":-152.47,"d":69.7,"m":5.2,"mt":"ml","p":"33 km WSW of Nanwalek, Alaska"},{"t":"2026-12-02T02:15:29","lat":51.499,"lon":176.742,"d":35,"m":4.5,"mt":"mb","p":"285 km ESE of Attu Station, Alaska"},{"t":"2026-12-02T01:06:22","lat":-16.124,"lon":-173.849,"d":104.2,"m":4.7,"mt":"mb","p":"19 km SSW of Hihifo, Tonga"},{"t":"2026-12-02T00:24:39","lat":50.099,"lon":131.877,"d":10,"m":4.7,"mt":"mb","p":"20 km WNW of Tyrma, Russia"},{"t":"2026-12-01T22:04:40","lat":-35.979,"lon":178.34,"d":10,"m":4.5,"mt":"mb","p":"179 km N of Hicks Bay, New Zealand"},{"t":"2026-12-01T21:55:24","lat":-35.995,"lon":178.395,"d":10,"m":4.8,"mt":"mb","p":"178 km N of Hicks Bay, New Zealand"},{"t":"2026-12-01T18:02:49","lat":-14.613,"lon":-174.059,"d":10,"m":4.5,"mt":"mb","p":"151 km N of Hihifo, Tonga"},{"t":"2026-12-01T15:59:41","lat":51.988,"lon":177.437,"d":9.2,"m":4.8,"mt":"mb","p":"Rat Islands, Aleutian Islands, Alaska"},{"t":"2026-12-01T15:27:16","lat":5.348,"lon":-76.313,"d":111.6,"m":4.6,"mt":"mb","p":"13 km ESE of Bagadó, Colombia"},{"t":"2026-12-01T12:52:47","lat":43.135,"lon":146.845,"d":35,"m":4.6,"mt":"mb","p":"74 km S of Shikotan, Russia"},{"t":"2026-12-01T12:11:34","lat":0.265,"lon":121.522,"d":156.3,"m":4.8,"mt":"mb","p":"174 km W of Gorontalo, Indonesia"},{"t":"2026-12-01T11:14:09","lat":17.817,"lon":-46.612,"d":10,"m":4.7,"mt":"mb","p":"northern Mid-Atlantic Ridge"},{"t":"2026-12-01T09:56:27","lat":33.459,"lon":46.87,"d":10,"m":4.9,"mt":"mww","p":"46 km ESE of Īlām, Iran"},{"t":"2026-12-01T09:26:48","lat":-23.501,"lon":178.848,"d":590.4,"m":4.6,"mt":"mb","p":"south of the Fiji Islands"},{"t":"2026-12-01T08:03:53","lat":-31.292,"lon":-68.757,"d":101.7,"m":4.5,"mt":"mb","p":"27 km NW of Albardón, Argentina"},{"t":"2026-12-01T07:20:46","lat":-8.805,"lon":125.165,"d":10,"m":4.8,"mt":"mb","p":"21 km NNW of Maliana, Timor Leste"},{"t":"2026-12-01T01:31:58","lat":-18.921,"lon":-69.054,"d":128.8,"m":4.6,"mt":"mb","p":"58 km NE of Camiña, Chile"},{"t":"2026-11-30T23:39:53","lat":51.55,"lon":176.473,"d":10,"m":4.5,"mt":"mb","p":"267 km SE of Attu Station, Alaska"},{"t":"2026-11-30T23:29:37","lat":-20.309,"lon":-173.511,"d":10,"m":4.8,"mt":"mb","p":"103 km ESE of Pangai, Tonga"},{"t":"2026-11-30T22:18:00","lat":-2.747,"lon":141.013,"d":20.6,"m":4.7,"mt":"mb","p":"32 km WSW of Vanimo, Papua New Guinea"},{"t":"2026-11-30T21:52:36","lat":-58.267,"lon":-26.227,"d":115.7,"m":5,"mt":"mb","p":"South Sandwich Islands region"},{"t":"2026-11-30T20:24:18","lat":51.642,"lon":176.64,"d":10,"m":5.2,"mt":"mww","p":"271 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T20:07:32","lat":-16.9,"lon":-172.357,"d":10,"m":4.6,"mt":"mb","p":"185 km SE of Hihifo, Tonga"},{"t":"2026-11-30T19:17:39","lat":51.805,"lon":176.677,"d":10,"m":4.7,"mt":"mb","p":"264 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T17:25:27","lat":-21.404,"lon":170.338,"d":167.9,"m":4.7,"mt":"mb","p":"233 km SSE of Isangel, Vanuatu"},{"t":"2026-11-30T15:57:16","lat":51.636,"lon":177.006,"d":10,"m":4.5,"mt":"mb","p":"293 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T15:50:25","lat":14.176,"lon":-91.542,"d":86.8,"m":4.7,"mt":"mb","p":"22 km WSW of Tiquisate, Guatemala"},{"t":"2026-11-30T15:30:44","lat":51.752,"lon":176.841,"d":10,"m":4.5,"mt":"mb","p":"277 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T15:16:41","lat":-41.834,"lon":-71.31,"d":215.3,"m":4.6,"mt":"mb","p":"23 km NE of El Bolsón, Argentina"},{"t":"2026-11-30T13:35:59","lat":16.465,"lon":-93.634,"d":127,"m":6.8,"mt":"mww","p":"3 km S of Nueva Palestina, Mexico"},{"t":"2026-11-30T13:11:53","lat":51.783,"lon":176.741,"d":10,"m":4.5,"mt":"mb","p":"269 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T12:59:59","lat":52.109,"lon":177.098,"d":10,"m":5,"mt":"mb","p":"278 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T12:53:16","lat":51.751,"lon":176.78,"d":10,"m":5.2,"mt":"mb","p":"273 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T10:47:54","lat":51.807,"lon":176.11,"d":10,"m":4.5,"mt":"mb","p":"230 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T10:36:40","lat":53.746,"lon":157.961,"d":190.9,"m":4.5,"mt":"mb","p":"68 km NNW of Yelizovo, Russia"},{"t":"2026-11-30T10:33:59","lat":23.949,"lon":-46.329,"d":10,"m":5.3,"mt":"mb","p":"northern Mid-Atlantic Ridge"},{"t":"2026-11-30T10:32:19","lat":-18.969,"lon":169.603,"d":293.1,"m":4.8,"mt":"mb","p":"71 km NNE of Isangel, Vanuatu"},{"t":"2026-11-30T07:48:59","lat":-44.468,"lon":168.255,"d":10,"m":4.6,"mt":"mwr","p":"65 km NNW of Arthurs Point, New Zealand"},{"t":"2026-11-30T07:45:42","lat":51.956,"lon":176.951,"d":10,"m":4.6,"mt":"mb","p":"274 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T07:12:12","lat":-28.08,"lon":-177.731,"d":10,"m":5.2,"mt":"mb","p":"Kermadec Islands region"},{"t":"2026-11-30T07:07:25","lat":51.932,"lon":176.97,"d":10,"m":4.5,"mt":"mb","p":"276 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T07:04:42","lat":51.676,"lon":177.092,"d":10,"m":4.9,"mt":"mb","p":"296 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T06:52:54","lat":52.178,"lon":177.278,"d":10,"m":5.4,"mt":"mb","p":"287 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T06:36:07","lat":-4.904,"lon":35.129,"d":10,"m":4.5,"mt":"mb","p":"28 km ENE of Mungaa, Tanzania"},{"t":"2026-11-30T06:25:01","lat":52.202,"lon":177.23,"d":10,"m":4.9,"mt":"mb","p":"283 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T05:21:59","lat":51.634,"lon":176.8,"d":10,"m":5.3,"mt":"mb","p":"281 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T05:18:25","lat":51.701,"lon":177.271,"d":10,"m":5,"mt":"mb","p":"Rat Islands, Aleutian Islands, Alaska"},{"t":"2026-11-30T04:55:15","lat":51.594,"lon":176.622,"d":10,"m":4.8,"mt":"mb","p":"272 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T04:36:02","lat":51.94,"lon":177.218,"d":15.1,"m":4.7,"mt":"mb","p":"292 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T03:51:59","lat":57.427,"lon":-154.488,"d":28.4,"m":4.6,"mt":"ml","p":"15 km S of Karluk, Alaska"},{"t":"2026-11-30T03:47:17","lat":52.129,"lon":177.358,"d":10,"m":4.8,"mt":"mb","p":"294 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T03:35:06","lat":51.796,"lon":176.91,"d":10,"m":5.4,"mt":"mb","p":"279 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T03:25:19","lat":-23.752,"lon":-179.723,"d":510.4,"m":4.5,"mt":"mb","p":"south of the Fiji Islands"},{"t":"2026-11-30T03:24:42","lat":51.771,"lon":176.936,"d":10,"m":4.6,"mt":"mb","p":"282 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T03:18:10","lat":51.735,"lon":176.77,"d":10,"m":5.3,"mt":"mb","p":"273 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T03:16:45","lat":51.84,"lon":177.448,"d":10.9,"m":4.6,"mt":"mb","p":"Rat Islands, Aleutian Islands, Alaska"},{"t":"2026-11-30T03:12:50","lat":51.966,"lon":177.073,"d":10,"m":5.8,"mt":"mb","p":"282 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T03:07:41","lat":51.868,"lon":176.888,"d":10,"m":7.4,"mt":"mww","p":"274 km ESE of Attu Station, Alaska"},{"t":"2026-11-30T02:49:41","lat":2.728,"lon":126.658,"d":49.1,"m":4.7,"mt":"mb","p":"186 km NW of Tobelo, Indonesia"},{"t":"2026-11-30T02:48:30","lat":35.537,"lon":76.522,"d":41.2,"m":5.1,"mt":"mww","p":"72 km NNW of Thang, India"},{"t":"2026-11-29T21:48:19","lat":-7.579,"lon":-13.529,"d":10,"m":5,"mt":"mb","p":"104 km ENE of Georgetown, Saint Helena"},{"t":"2026-11-29T20:29:07","lat":-12.86,"lon":166.336,"d":10,"m":5.2,"mt":"mww","p":"173 km NW of Sola, Vanuatu"},{"t":"2026-11-29T19:32:42","lat":7.57,"lon":-80.422,"d":10,"m":4.6,"mt":"mb","p":"8 km SSW of Bayano, Panama"},{"t":"2026-11-29T17:12:55","lat":-33.822,"lon":-179.234,"d":35,"m":4.6,"mt":"mb","p":"south of the Kermadec Islands"},{"t":"2026-11-29T17:04:37","lat":53.732,"lon":158.019,"d":187.2,"m":4.5,"mt":"mb","p":"64 km NNW of Yelizovo, Russia"},{"t":"2026-11-29T15:58:51","lat":-15.041,"lon":167.256,"d":126.2,"m":4.5,"mt":"mb","p":"19 km E of Port-Olry, Vanuatu"},{"t":"2026-11-29T15:18:59","lat":0.195,"lon":123.991,"d":139.1,"m":4.5,"mt":"mb","p":"57 km WSW of Modisi, Indonesia"},{"t":"2026-11-29T11:44:27","lat":-6.474,"lon":143.845,"d":10,"m":4.5,"mt":"mb","p":"26 km SW of Ialibu, Papua New Guinea"},{"t":"2026-11-29T08:38:17","lat":-6.368,"lon":147.409,"d":76.1,"m":4.6,"mt":"mb","p":"52 km WNW of Finschhafen, Papua New Guinea"},{"t":"2026-11-29T07:34:59","lat":8.24,"lon":-39.52,"d":10,"m":5.3,"mt":"mb","p":"central Mid-Atlantic Ridge"},{"t":"2026-11-29T06:51:55","lat":-45.006,"lon":34.917,"d":10,"m":5.3,"mt":"mww","p":"Prince Edward Islands region"},{"t":"2026-11-29T06:15:08","lat":-44.75,"lon":36.223,"d":10,"m":4.5,"mt":"mb","p":"Prince Edward Islands region"},{"t":"2026-11-29T04:54:24","lat":2.781,"lon":126.769,"d":35,"m":5,"mt":"mb","p":"180 km NW of Tobelo, Indonesia"},{"t":"2026-11-29T04:17:11","lat":26.356,"lon":127.332,"d":40.7,"m":5,"mt":"mww","p":"38 km WNW of Naha, Japan"},{"t":"2026-11-29T04:14:09","lat":-16.774,"lon":167.2,"d":10,"m":5.1,"mt":"mww","p":"78 km SSW of Lakatoro, Vanuatu"},{"t":"2026-11-29T02:27:59","lat":-35.84,"lon":178.26,"d":10,"m":5.1,"mt":"mb","p":"195 km N of Hicks Bay, New Zealand"},{"t":"2026-11-29T01:30:50","lat":2.784,"lon":126.737,"d":35,"m":5.4,"mt":"mb","p":"183 km NW of Tobelo, Indonesia"},{"t":"2026-11-29T01:04:21","lat":2.651,"lon":126.989,"d":35,"m":4.5,"mt":"mb","p":"152 km NW of Tobelo, Indonesia"},{"t":"2026-11-28T23:31:35","lat":-13.838,"lon":169.434,"d":10,"m":4.8,"mt":"mb","p":"203 km E of Sola, Vanuatu"},{"t":"2026-11-28T21:14:24","lat":2.847,"lon":126.781,"d":27.1,"m":5.2,"mt":"mb","p":"184 km NW of Tobelo, Indonesia"},{"t":"2026-11-28T21:12:45","lat":2.878,"lon":126.93,"d":23,"m":5.1,"mt":"mb","p":"174 km NW of Tobelo, Indonesia"},{"t":"2026-11-28T21:03:27","lat":2.923,"lon":126.945,"d":35,"m":5.2,"mt":"mb","p":"177 km NW of Tobelo, Indonesia"},{"t":"2026-11-28T20:20:36","lat":-3.721,"lon":128.293,"d":109.8,"m":4.5,"mt":"mb","p":"12 km ESE of Ambon, Indonesia"},{"t":"2026-11-28T20:13:32","lat":59.602,"lon":-129.149,"d":10,"m":5.1,"mt":"mww","p":"56 km SSW of Watson Lake, Canada"},{"t":"2026-11-28T19:41:21","lat":33.852,"lon":-118.47,"d":12.8,"m":4.5,"mt":"mw","p":"7 km WSW of Manhattan Beach, CA"},{"t":"2026-11-28T19:25:35","lat":26.294,"lon":143.629,"d":10,"m":4.5,"mt":"mb","p":""},{"t":"2026-11-28T17:38:14","lat":-35.872,"lon":178.311,"d":10,"m":5.2,"mt":"mww","p":"191 km N of Hicks Bay, New Zealand"},{"t":"2026-11-28T17:30:29","lat":33.857,"lon":-118.46,"d":12.8,"m":5,"mt":"mw","p":"5 km SW of Manhattan Beach, CA"},{"t":"2026-11-28T17:10:04","lat":-35.936,"lon":178.394,"d":10,"m":5.5,"mt":"mww","p":"184 km N of Hicks Bay, New Zealand"},{"t":"2026-11-28T13:15:07","lat":53.705,"lon":157.993,"d":191,"m":6.7,"mt":"mww","p":"62 km NNW of Yelizovo, Russia"},{"t":"2026-11-28T11:07:21","lat":1.339,"lon":127.943,"d":154.6,"m":4.7,"mt":"mb","p":"43 km S of Tobelo, Indonesia"},{"t":"2026-11-28T09:16:40","lat":-18.494,"lon":-172.7,"d":10,"m":4.6,"mt":"mb","p":"136 km E of Neiafu, Tonga"},{"t":"2026-11-28T08:30:39","lat":4.908,"lon":94.298,"d":37.3,"m":4.5,"mt":"mb","p":"134 km WSW of Banda Aceh, Indonesia"},{"t":"2026-11-28T02:55:35","lat":-18.94,"lon":-70.298,"d":79.5,"m":4.6,"mt":"mb","p":"27 km NNW of Cuya, Chile"},{"t":"2026-11-28T02:25:05","lat":-24.308,"lon":-67.137,"d":170.4,"m":5.2,"mt":"mww","p":"83 km W of San Antonio de los Cobres, Argentina"},{"t":"2026-11-28T01:36:48","lat":2.289,"lon":126.036,"d":80.2,"m":4.6,"mt":"mb","p":"137 km NE of Bitung, Indonesia"},{"t":"2026-11-28T01:17:42","lat":22.257,"lon":101.732,"d":10,"m":5.1,"mt":"mww","p":"74 km NNW of Phôngsali, Laos"},{"t":"2026-11-28T01:08:45","lat":-36.052,"lon":178.414,"d":10,"m":4.8,"mt":"mb","p":"172 km N of Hicks Bay, New Zealand"},{"t":"2026-11-27T21:47:28","lat":31.201,"lon":140.297,"d":10,"m":4.5,"mt":"mb","p":"Izu Islands, Japan region"},{"t":"2026-11-27T12:48:16","lat":-18.329,"lon":-175.18,"d":271.6,"m":4.5,"mt":"mb","p":"131 km WNW of Neiafu, Tonga"},{"t":"2026-11-27T11:02:25","lat":51.393,"lon":159.366,"d":35.5,"m":4.8,"mt":"mb","p":"183 km SSE of Vilyuchinsk, Russia"},{"t":"2026-11-27T04:44:35","lat":-44.567,"lon":-79.78,"d":10,"m":5,"mt":"mww","p":"Off the coast of Aisen, Chile"},{"t":"2026-11-27T04:17:08","lat":2.047,"lon":126.695,"d":33.6,"m":4.7,"mt":"mb","p":"150 km WNW of Tobelo, Indonesia"},{"t":"2026-11-27T02:14:40","lat":65.718,"lon":-37.436,"d":9.9,"m":4.5,"mt":"mb","p":"14 km NE of Tasiilaq, Greenland"},{"t":"2026-11-27T02:13:20","lat":-14.561,"lon":167.975,"d":10,"m":5,"mt":"mww","p":"88 km SSE of Sola, Vanuatu"},{"t":"2026-11-27T00:07:00","lat":-9.651,"lon":161.182,"d":65.7,"m":5.1,"mt":"mb","p":"111 km SSE of Auki, Solomon Islands"},{"t":"2026-11-26T19:33:08","lat":28.234,"lon":141.147,"d":84.4,"m":5.1,"mt":"mww","p":"Bonin Islands, Japan region"},{"t":"2026-11-26T16:18:00","lat":4.626,"lon":125.8,"d":166.5,"m":4.5,"mt":"mb","p":"93 km SSE of Sarangani, Philippines"},{"t":"2026-11-26T15:26:43","lat":19.795,"lon":-109.373,"d":10,"m":5.7,"mt":"mww","p":"Revilla Gigedo Islands region"},{"t":"2026-11-26T09:22:45","lat":-20.536,"lon":-177.763,"d":493.9,"m":5.2,"mt":"mb","p":"265 km WNW of Houma, Tonga"},{"t":"2026-11-26T09:08:40","lat":-10.562,"lon":117.196,"d":15.1,"m":5.5,"mt":"mb","p":"204 km S of Taliwang, Indonesia"},{"t":"2026-11-26T09:00:41","lat":-10.773,"lon":117.101,"d":10,"m":4.8,"mt":"mb","p":"225 km S of Taliwang, Indonesia"},{"t":"2026-11-26T03:30:28","lat":14.267,"lon":-93.12,"d":10,"m":4.6,"mt":"mb","p":"90 km SW of Puerto Madero, Mexico"},{"t":"2026-11-26T02:09:17","lat":-35.942,"lon":178.283,"d":10,"m":5,"mt":"mww","p":"183 km N of Hicks Bay, New Zealand"},{"t":"2026-11-26T01:48:44","lat":-35.862,"lon":178.409,"d":10,"m":5.2,"mt":"mww","p":"193 km N of Hicks Bay, New Zealand"},{"t":"2026-11-25T23:26:09","lat":-17.47,"lon":-173.47,"d":35,"m":4.6,"mt":"mb","p":"141 km NNE of Neiafu, Tonga"},{"t":"2026-11-25T23:20:01","lat":-17.85,"lon":-173.547,"d":35,"m":4.6,"mt":"mb","p":"99 km NNE of Neiafu, Tonga"},{"t":"2026-11-25T21:32:33","lat":-35.898,"lon":178.563,"d":10,"m":4.6,"mt":"mb","p":"190 km N of Hicks Bay, New Zealand"},{"t":"2026-11-25T20:48:57","lat":-11.764,"lon":166.434,"d":131.3,"m":4.6,"mt":"mb","p":"134 km SSE of Lata, Solomon Islands"},{"t":"2026-11-25T18:59:29","lat":-17.671,"lon":168.081,"d":51.4,"m":4.6,"mt":"mb","p":"25 km WNW of Port-Vila, Vanuatu"},{"t":"2026-11-25T18:07:58","lat":38.344,"lon":20.646,"d":41.8,"m":4.5,"mt":"mb","p":"6 km WSW of Itháki, Greece"},{"t":"2026-11-25T12:08:13","lat":-0.358,"lon":123.039,"d":109.1,"m":5.1,"mt":"mb","p":"71 km NNE of Luwuk, Indonesia"},{"t":"2026-11-25T08:47:16","lat":21.831,"lon":121.47,"d":10,"m":5.3,"mt":"mww","p":"77 km ESE of Hengchun, Taiwan"},{"t":"2026-11-25T08:18:03","lat":-17.593,"lon":65.796,"d":10,"m":4.6,"mt":"mb","p":"Mauritius - Reunion region"},{"t":"2026-11-25T06:34:05","lat":-35.982,"lon":178.431,"d":10,"m":5.2,"mt":"mww","p":"179 km N of Hicks Bay, New Zealand"},{"t":"2026-11-25T06:05:42","lat":-35.969,"lon":178.192,"d":10,"m":4.6,"mt":"mb","p":"181 km N of Hicks Bay, New Zealand"},{"t":"2026-11-25T04:30:32","lat":-6.351,"lon":151.493,"d":10,"m":4.7,"mt":"mb","p":"174 km ESE of Kimbe, Papua New Guinea"},{"t":"2026-11-25T01:38:45","lat":-63.1,"lon":170.883,"d":10,"m":5.9,"mt":"mww","p":"Balleny Islands region"},{"t":"2026-11-24T23:29:55","lat":10.878,"lon":122.474,"d":36.5,"m":4.7,"mt":"mb","p":"1 km W of Cabatuan, Philippines"},{"t":"2026-11-24T22:36:31","lat":-15.331,"lon":-75.647,"d":10,"m":4.5,"mt":"mb","p":"52 km W of San Juan, Peru"},{"t":"2026-11-24T21:11:41","lat":-5.658,"lon":153.706,"d":10,"m":5.1,"mt":"mb","p":"210 km WNW of Panguna, Papua New Guinea"},{"t":"2026-11-24T20:27:57","lat":-30.991,"lon":-71.467,"d":47.4,"m":4.5,"mt":"mb","p":"50 km SSW of Ovalle, Chile"},{"t":"2026-11-24T16:40:47","lat":31.082,"lon":131.419,"d":49.9,"m":4.6,"mt":"mb","p":"47 km SSE of Kushima, Japan"},{"t":"2026-11-24T16:20:18","lat":51.49,"lon":159.569,"d":28.2,"m":4.5,"mt":"mb","p":"179 km SSE of Vilyuchinsk, Russia"},{"t":"2026-11-24T15:39:43","lat":37.11,"lon":27.747,"d":10,"m":4.7,"mt":"mb","p":"14 km ESE of Güvercinlik, Turkey"},{"t":"2026-11-24T13:22:40","lat":-28.601,"lon":-71.426,"d":46.9,"m":4.8,"mt":"mwr","p":"65 km W of Vallenar, Chile"},{"t":"2026-11-24T11:55:15","lat":13.903,"lon":144.578,"d":154.9,"m":4.9,"mt":"mb","p":"49 km NNW of Asan-Maina Village, Guam"},{"t":"2026-11-24T11:51:44","lat":14.414,"lon":-93.193,"d":35,"m":5.2,"mt":"mb","p":"89 km WSW of Puerto Madero, Mexico"},{"t":"2026-11-24T11:06:13","lat":-17.738,"lon":65.69,"d":10,"m":6.4,"mt":"mww","p":"Mauritius - Reunion region"},{"t":"2026-11-24T10:18:13","lat":-55.614,"lon":-26.409,"d":10,"m":4.7,"mt":"mb","p":"South Sandwich Islands region"},{"t":"2026-11-24T07:40:19","lat":41.89,"lon":82.653,"d":10,"m":4.6,"mt":"mb","p":"30 km NW of Kuqa, China"},{"t":"2026-11-24T01:55:57","lat":7.518,"lon":-80.601,"d":14.2,"m":4.5,"mt":"mb","p":"9 km N of La Tronosa, Panama"},{"t":"2026-11-24T01:32:41","lat":27.853,"lon":87.93,"d":10,"m":5.3,"mt":"mb","p":"69 km WNW of Mangan, India"},{"t":"2026-11-24T00:37:53","lat":-5.72,"lon":147.215,"d":166.4,"m":4.5,"mt":"mb","p":"113 km NNE of Lae, Papua New Guinea"},{"t":"2026-11-24T00:34:43","lat":-62.622,"lon":-158.199,"d":10,"m":4.7,"mt":"mb","p":"Pacific-Antarctic Ridge"},{"t":"2026-11-24T00:15:06","lat":1.687,"lon":127.409,"d":135.2,"m":4.6,"mt":"mb","p":"66 km W of Tobelo, Indonesia"},{"t":"2026-11-23T21:25:33","lat":12.329,"lon":144.066,"d":35,"m":4.6,"mt":"mb","p":"122 km SSW of Merizo Village, Guam"},{"t":"2026-11-23T15:10:58","lat":-57.35,"lon":-25.98,"d":105.3,"m":4.7,"mt":"mb","p":"South Sandwich Islands region"},{"t":"2026-11-23T11:24:31","lat":1.407,"lon":132.074,"d":10,"m":4.8,"mt":"mb","p":"206 km SSE of Tobi Village, Palau"},{"t":"2026-11-23T10:39:26","lat":-6.757,"lon":147.652,"d":63.9,"m":4.6,"mt":"mb","p":"30 km SW of Finschhafen, Papua New Guinea"},{"t":"2026-11-23T10:39:19","lat":49.779,"lon":131.595,"d":9.9,"m":4.7,"mt":"mb","p":"49 km SW of Tyrma, Russia"},{"t":"2026-11-23T09:35:10","lat":-13.791,"lon":170.896,"d":652.2,"m":4.5,"mt":"mb","p":"Vanuatu region"},{"t":"2026-11-23T08:10:03","lat":41.972,"lon":82.721,"d":10,"m":4.7,"mt":"mb","p":"33 km NNW of Kuqa, China"},{"t":"2026-11-23T08:01:26","lat":-60.553,"lon":154.009,"d":10,"m":5.5,"mt":"mww","p":"west of Macquarie Island"},{"t":"2026-11-23T07:36:22","lat":-7.463,"lon":128.366,"d":135.9,"m":5.4,"mt":"mww","p":"190 km NE of Lospalos, Timor Leste"},{"t":"2026-11-23T06:47:39","lat":-7.145,"lon":129.46,"d":139.3,"m":4.5,"mt":"mb","p":"Kepulauan Babar, Indonesia"},{"t":"2026-11-23T06:34:19","lat":12.776,"lon":-60.03,"d":60.2,"m":4.5,"mt":"mb","p":"57 km SW of Bridgetown, Barbados"},{"t":"2026-11-23T06:28:30","lat":1.424,"lon":126.301,"d":48.3,"m":4.7,"mt":"mb","p":"130 km E of Bitung, Indonesia"},{"t":"2026-11-23T05:22:34","lat":50.178,"lon":157.572,"d":28.5,"m":4.5,"mt":"mb","p":"116 km ESE of Severo-Kuril’sk, Russia"},{"t":"2026-11-23T05:17:57","lat":-8.223,"lon":109.139,"d":81.5,"m":4.5,"mt":"mb","p":"56 km SSE of Cilacap, Indonesia"},{"t":"2026-11-23T04:28:35","lat":-23.348,"lon":171.565,"d":10,"m":4.5,"mt":"mb","p":"southeast of the Loyalty Islands"},{"t":"2026-11-23T04:19:03","lat":-24.787,"lon":-175.212,"d":10,"m":4.8,"mt":"mb","p":"south of Tonga"},{"t":"2026-11-23T04:18:21","lat":-4.833,"lon":153.595,"d":115.5,"m":5,"mt":"mb","p":"156 km ESE of Kokopo, Papua New Guinea"},{"t":"2026-11-23T03:07:53","lat":-13.629,"lon":172.254,"d":615.4,"m":4.5,"mt":"mb","p":"Vanuatu region"},{"t":"2026-11-23T02:47:03","lat":-13.561,"lon":172.091,"d":611.3,"m":4.6,"mt":"mb","p":"Vanuatu region"},{"t":"2026-11-23T02:40:58","lat":-13.666,"lon":172.249,"d":598,"m":6.5,"mt":"mww","p":"Vanuatu region"},{"t":"2026-11-23T02:14:59","lat":41.929,"lon":82.522,"d":10,"m":4.9,"mt":"mb","p":"41 km NW of Kuqa, China"},{"t":"2026-11-23T00:08:01","lat":2.96,"lon":126.375,"d":53.3,"m":4.7,"mt":"mb","p":"217 km NE of Bitung, Indonesia"},{"t":"2026-11-22T23:50:42","lat":3.061,"lon":126.424,"d":29.4,"m":4.7,"mt":"mb","p":"229 km NW of Tobelo, Indonesia"},{"t":"2026-11-22T21:58:15","lat":-14.173,"lon":165.718,"d":10,"m":4.9,"mt":"mb","p":"174 km WNW of Port-Olry, Vanuatu"},{"t":"2026-11-22T21:47:32","lat":-21.967,"lon":-68.715,"d":121.8,"m":4.5,"mt":"mb","p":"58 km NNE of Calama, Chile"},{"t":"2026-11-22T21:35:30","lat":-10.902,"lon":-75.999,"d":113.7,"m":5.4,"mt":"mb","p":"4 km ENE of Carhuamayo, Peru"},{"t":"2026-11-22T20:59:39","lat":-22.085,"lon":-178.202,"d":361.8,"m":4.5,"mt":"mb","p":"south of the Fiji Islands"},{"t":"2026-11-22T20:54:52","lat":-19.695,"lon":169.114,"d":116.8,"m":4.6,"mt":"mb","p":"24 km SW of Isangel, Vanuatu"},{"t":"2026-11-22T18:03:23","lat":-24.84,"lon":179.669,"d":523.1,"m":4.6,"mt":"mb","p":"south of the Fiji Islands"},{"t":"2026-11-22T15:05:46","lat":28.774,"lon":56.745,"d":10,"m":4.6,"mt":"mb","p":"55 km S of Kūh Sefīd, Iran"},{"t":"2026-11-22T13:43:02","lat":41.866,"lon":82.647,"d":10,"m":4.5,"mt":"mb","p":"28 km NW of Kuqa, China"},{"t":"2026-11-22T10:46:04","lat":-24.415,"lon":-176.323,"d":62.1,"m":4.9,"mt":"mb","p":"south of the Fiji Islands"},{"t":"2026-11-22T09:08:27","lat":43.42,"lon":87.984,"d":10,"m":5,"mt":"mb","p":"52 km SE of Ürümqi, China"},{"t":"2026-11-22T07:54:39","lat":3.071,"lon":126.487,"d":41,"m":5.4,"mt":"mb","p":"225 km NW of Tobelo, Indonesia"},{"t":"2026-11-22T07:08:27","lat":-18.791,"lon":65.154,"d":10,"m":4.9,"mt":"mb","p":"207 km ENE of Port Mathurin, Mauritius"},{"t":"2026-11-22T07:07:03","lat":4.523,"lon":127.358,"d":43.1,"m":4.9,"mt":"mb","p":"231 km ESE of Sarangani, Philippines"},{"t":"2026-11-22T06:53:30","lat":-18.629,"lon":65.142,"d":10,"m":4.7,"mt":"mb","p":"215 km ENE of Port Mathurin, Mauritius"},{"t":"2026-11-22T06:52:37","lat":-18.689,"lon":65.028,"d":10,"m":4.8,"mt":"mb","p":"202 km ENE of Port Mathurin, Mauritius"},{"t":"2026-11-22T06:18:31","lat":-5.283,"lon":34.8,"d":10,"m":4.5,"mt":"mb","p":"16 km SSE of Ikungi, Tanzania"},{"t":"2026-11-22T05:51:59","lat":-10.816,"lon":-75.979,"d":118,"m":5,"mt":"mww","p":"12 km NNE of Carhuamayo, Peru"},{"t":"2026-11-22T05:38:23","lat":12.056,"lon":143.893,"d":10,"m":4.7,"mt":"mb","p":"158 km SSW of Merizo Village, Guam"},{"t":"2026-11-22T03:24:23","lat":-0.756,"lon":98.832,"d":27.9,"m":4.5,"mt":"mb","p":"144 km W of Pariaman, Indonesia"}];

// Konfigurasi global Chart.js untuk tema gelap
Chart.defaults.color = '#94a3b8';
Chart.defaults.font.family = "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif";
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.padding = 16;

const charts = {
  trend: null,
  region: null,
  depth: null,
  scatter: null,
};

let allQuakes = [];

// ----------------------------------------------------------------------------
// Utilitas Parsing & Klasifikasi
// ----------------------------------------------------------------------------

function extractRegion(place) {
  if (!place) return 'Tidak Diketahui';
  const idx = place.lastIndexOf(', ');
  if (idx !== -1) {
    return place.slice(idx + 2).trim();
  }
  return place.trim();
}

function getDepthCategory(depth) {
  if (depth < 70) return 'shallow';
  if (depth <= 300) return 'intermediate';
  return 'deep';
}

function getDepthLabel(category) {
  if (category === 'shallow') return 'Dangkal (< 70 km)';
  if (category === 'intermediate') return 'Menengah (70–300 km)';
  return 'Dalam (> 300 km)';
}

function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}

function parseCSVText(csvText) {
  const lines = csvText.trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  const headers = parseCSVLine(lines[0]);
  const idxTime = headers.indexOf('time');
  const idxLat = headers.indexOf('latitude');
  const idxLon = headers.indexOf('longitude');
  const idxDepth = headers.indexOf('depth');
  const idxMag = headers.indexOf('mag');
  const idxMagType = headers.indexOf('magType');
  const idxPlace = headers.indexOf('place');

  const records = [];
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const cols = parseCSVLine(lines[i]);
    const mag = parseFloat(cols[idxMag]);
    const depth = parseFloat(cols[idxDepth]);
    if (Number.isNaN(mag) || Number.isNaN(depth)) continue;

    records.push({
      t: (cols[idxTime] || '').slice(0, 19),
      lat: Math.round(parseFloat(cols[idxLat]) * 1000) / 1000,
      lon: Math.round(parseFloat(cols[idxLon]) * 1000) / 1000,
      d: Math.round(depth * 10) / 10,
      m: Math.round(mag * 10) / 10,
      mt: cols[idxMagType] || 'mb',
      p: cols[idxPlace] || 'Unknown',
    });
  }
  return records;
}

async function loadDataset() {
  try {
    const res = await fetch('./DATASET/4.5_month.csv');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const text = await res.text();
    const parsed = parseCSVText(text);
    if (parsed.length > 0) return parsed;
  } catch (_) {
    // Fallback otomatis saat dibuka langsung via file:// (tanpa local server)
  }
  return FALLBACK_DATA;
}

// ----------------------------------------------------------------------------
// Animasi Count-Up KPI
// ----------------------------------------------------------------------------

function animateNumber(element, target, decimals = 0, suffix = '') {
  const duration = 550;
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;
    element.textContent = `${current.toFixed(decimals)}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = `${target.toFixed(decimals)}${suffix}`;
    }
  }

  requestAnimationFrame(step);
}

// ----------------------------------------------------------------------------
// Filter & Transformasi Data
// ----------------------------------------------------------------------------

function populateRegionDropdown(quakes) {
  const select = document.getElementById('regionFilter');
  const counts = {};

  quakes.forEach((q) => {
    counts[q.region] = (counts[q.region] || 0) + 1;
  });

  const sortedRegions = Object.entries(counts).sort((a, b) => b[1] - a[1]);

  sortedRegions.forEach(([region, count]) => {
    const opt = document.createElement('option');
    opt.value = region;
    opt.textContent = `${region} (${count})`;
    select.appendChild(opt);
  });
}

function getFilteredQuakes() {
  const regionVal = document.getElementById('regionFilter').value;
  const magMin = parseFloat(document.getElementById('magFilter').value);
  const depthVal = document.getElementById('depthFilter').value;

  return allQuakes.filter((q) => {
    if (regionVal !== 'ALL' && q.region !== regionVal) return false;
    if (q.m < magMin) return false;
    if (depthVal !== 'ALL' && q.depthCat !== depthVal) return false;
    return true;
  });
}

// ----------------------------------------------------------------------------
// Update KPI & Tabel
// ----------------------------------------------------------------------------

function updateKPIs(filtered) {
  const elTotal = document.getElementById('kpiTotal');
  const elTotalMeta = document.getElementById('kpiTotalMeta');
  const elMaxMag = document.getElementById('kpiMaxMag');
  const elMaxPlace = document.getElementById('kpiMaxPlace');
  const elAvgMag = document.getElementById('kpiAvgMag');
  const elAvgDepth = document.getElementById('kpiAvgDepth');

  if (filtered.length === 0) {
    elTotal.textContent = '0';
    elTotalMeta.textContent = 'Tidak ada data cocok dengan filter';
    elMaxMag.textContent = '0.0 M';
    elMaxPlace.textContent = '-';
    elAvgMag.textContent = '0.00 M';
    elAvgDepth.textContent = '0.0 km';
    return;
  }

  let maxQuake = filtered[0];
  let sumMag = 0;
  let sumDepth = 0;

  filtered.forEach((q) => {
    if (q.m > maxQuake.m) maxQuake = q;
    sumMag += q.m;
    sumDepth += q.d;
  });

  const avgMag = sumMag / filtered.length;
  const avgDepth = sumDepth / filtered.length;

  animateNumber(elTotal, filtered.length, 0, '');
  elTotalMeta.textContent = `Dari total ${allQuakes.length} kejadian tercatat`;
  animateNumber(elMaxMag, maxQuake.m, 1, ' M');
  elMaxPlace.textContent = maxQuake.p;
  animateNumber(elAvgMag, avgMag, 2, ' M');
  animateNumber(elAvgDepth, avgDepth, 1, ' km');
}

function updateTable(filtered) {
  const tbody = document.getElementById('quakeTableBody');
  const badge = document.getElementById('tableCountBadge');
  tbody.innerHTML = '';

  const top10 = [...filtered]
    .sort((a, b) => b.m - a.m || b.t.localeCompare(a.t))
    .slice(0, 10);

  badge.textContent = `Menampilkan ${top10.length} dari ${filtered.length} kejadian`;

  if (top10.length === 0) {
    const tr = document.createElement('tr');
    tr.innerHTML = '<td colspan="5" style="text-align:center;color:#64748b;">Tidak ada kejadian gempa untuk filter ini.</td>';
    tbody.appendChild(tr);
    return;
  }

  top10.forEach((q) => {
    const tr = document.createElement('tr');
    const magClass = q.m >= 6.0 ? 'mag-high' : q.m >= 5.0 ? 'mag-mid' : 'mag-low';
    const timeFormatted = q.t.replace('T', ' ');

    tr.innerHTML = `
      <td class="mono">${timeFormatted}</td>
      <td>${q.p}</td>
      <td><span class="mag-pill ${magClass}">${q.m.toFixed(1)}</span></td>
      <td class="mono">${q.d.toFixed(1)} km</td>
      <td>${getDepthLabel(q.depthCat)}</td>
    `;
    tbody.appendChild(tr);
  });
}

// ----------------------------------------------------------------------------
// Render & Update 4 Chart.js Visualisasi
// ----------------------------------------------------------------------------

function renderTrendChart(filtered) {
  const dailyMap = {};

  filtered.forEach((q) => {
    const dateKey = q.t.slice(0, 10);
    if (!dailyMap[dateKey]) {
      dailyMap[dateKey] = { total: 0, strong: 0 };
    }
    dailyMap[dateKey].total += 1;
    if (q.m >= 5.0) dailyMap[dateKey].strong += 1;
  });

  const sortedDates = Object.keys(dailyMap).sort();
  const labels = sortedDates.map((d) => {
    const [, m, day] = d.split('-');
    return `${day}/${m}`;
  });
  const totalSeries = sortedDates.map((d) => dailyMap[d].total);
  const strongSeries = sortedDates.map((d) => dailyMap[d].strong);

  if (charts.trend) charts.trend.destroy();

  const ctx = document.getElementById('trendChart').getContext('2d');
  charts.trend = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Total Gempa (M ≥ 4.5)',
          data: totalSeries,
          borderColor: '#38bdf8',
          backgroundColor: 'rgba(56, 189, 248, 0.16)',
          borderWidth: 2.5,
          tension: 0.32,
          fill: true,
          pointRadius: 3.5,
          pointHoverRadius: 6,
        },
        {
          label: 'Gempa Kuat (M ≥ 5.0)',
          data: strongSeries,
          borderColor: '#fbbf24',
          backgroundColor: 'rgba(251, 191, 36, 0.12)',
          borderWidth: 2,
          tension: 0.32,
          fill: false,
          pointRadius: 3,
          pointHoverRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        tooltip: {
          backgroundColor: '#0f172a',
          borderColor: 'rgba(148, 163, 184, 0.3)',
          borderWidth: 1,
          padding: 10,
          callbacks: {
            title: (items) => `Tanggal: ${sortedDates[items[0].dataIndex]}`,
            label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y} kejadian`,
          },
        },
      },
      scales: {
        x: { grid: { color: 'rgba(148, 163, 184, 0.08)' } },
        y: {
          beginAtZero: true,
          ticks: { precision: 0 },
          grid: { color: 'rgba(148, 163, 184, 0.08)' },
          title: { display: true, text: 'Jumlah Kejadian', color: '#94a3b8' },
        },
      },
    },
  });
}

function renderRegionChart(filtered) {
  const counts = {};
  filtered.forEach((q) => {
    counts[q.region] = (counts[q.region] || 0) + 1;
  });

  const top10 = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  const labels = top10.map(([region]) => region);
  const values = top10.map(([, count]) => count);

  if (charts.region) charts.region.destroy();

  const ctx = document.getElementById('regionChart').getContext('2d');
  charts.region = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Jumlah Gempa',
          data: values,
          backgroundColor: 'rgba(129, 140, 248, 0.78)',
          borderColor: '#818cf8',
          borderWidth: 1,
          borderRadius: 6,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0f172a',
          borderColor: 'rgba(148, 163, 184, 0.3)',
          borderWidth: 1,
          callbacks: {
            label: (ctx) => ` ${ctx.parsed.x} kejadian gempa`,
          },
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          ticks: { precision: 0 },
          grid: { color: 'rgba(148, 163, 184, 0.08)' },
        },
        y: {
          grid: { display: false },
        },
      },
    },
  });
}

function renderDepthChart(filtered) {
  const counts = { shallow: 0, intermediate: 0, deep: 0 };
  filtered.forEach((q) => {
    counts[q.depthCat] += 1;
  });

  if (charts.depth) charts.depth.destroy();

  const ctx = document.getElementById('depthChart').getContext('2d');
  charts.depth = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Dangkal (< 70 km)', 'Menengah (70–300 km)', 'Dalam (> 300 km)'],
      datasets: [
        {
          data: [counts.shallow, counts.intermediate, counts.deep],
          backgroundColor: ['#38bdf8', '#fbbf24', '#fb7185'],
          borderColor: '#111a2e',
          borderWidth: 3,
          hoverOffset: 8,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          backgroundColor: '#0f172a',
          borderColor: 'rgba(148, 163, 184, 0.3)',
          borderWidth: 1,
          callbacks: {
            label: (ctx) => {
              const total = filtered.length || 1;
              const pct = ((ctx.parsed / total) * 100).toFixed(1);
              return ` ${ctx.label}: ${ctx.parsed} (${pct}%)`;
            },
          },
        },
      },
    },
  });
}

function renderScatterChart(filtered) {
  const groups = {
    shallow: [],
    intermediate: [],
    deep: [],
  };

  filtered.forEach((q) => {
    groups[q.depthCat].push({
      x: q.d,
      y: q.m,
      place: q.p,
      time: q.t.replace('T', ' '),
    });
  });

  if (charts.scatter) charts.scatter.destroy();

  const ctx = document.getElementById('scatterChart').getContext('2d');
  charts.scatter = new Chart(ctx, {
    type: 'scatter',
    data: {
      datasets: [
        {
          label: 'Dangkal (< 70 km)',
          data: groups.shallow,
          backgroundColor: 'rgba(56, 189, 248, 0.72)',
          pointRadius: 4.5,
          pointHoverRadius: 7,
        },
        {
          label: 'Menengah (70–300 km)',
          data: groups.intermediate,
          backgroundColor: 'rgba(251, 191, 36, 0.75)',
          pointRadius: 4.5,
          pointHoverRadius: 7,
        },
        {
          label: 'Dalam (> 300 km)',
          data: groups.deep,
          backgroundColor: 'rgba(251, 113, 133, 0.8)',
          pointRadius: 5,
          pointHoverRadius: 7.5,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          backgroundColor: '#0f172a',
          borderColor: 'rgba(148, 163, 184, 0.3)',
          borderWidth: 1,
          callbacks: {
            label: (ctx) => {
              const raw = ctx.raw;
              return [
                ` ${raw.place}`,
                ` Magnitudo: ${raw.y} M | Kedalaman: ${raw.x} km`,
                ` Waktu: ${raw.time} UTC`,
              ];
            },
          },
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          grid: { color: 'rgba(148, 163, 184, 0.08)' },
          title: { display: true, text: 'Kedalaman Hiposenter (km)', color: '#94a3b8' },
        },
        y: {
          suggestedMin: 4.4,
          grid: { color: 'rgba(148, 163, 184, 0.08)' },
          title: { display: true, text: 'Magnitudo (M)', color: '#94a3b8' },
        },
      },
    },
  });
}

// ----------------------------------------------------------------------------
// Orkestrasi Dashboard
// ----------------------------------------------------------------------------

function refreshDashboard() {
  const filtered = getFilteredQuakes();
  updateKPIs(filtered);
  updateTable(filtered);
  renderTrendChart(filtered);
  renderRegionChart(filtered);
  renderDepthChart(filtered);
  renderScatterChart(filtered);
}

async function init() {
  const raw = await loadDataset();
  allQuakes = raw.map((q) => ({
    ...q,
    region: extractRegion(q.p),
    depthCat: getDepthCategory(q.d),
  }));

  populateRegionDropdown(allQuakes);

  document.getElementById('regionFilter').addEventListener('change', refreshDashboard);
  document.getElementById('magFilter').addEventListener('change', refreshDashboard);
  document.getElementById('depthFilter').addEventListener('change', refreshDashboard);
  document.getElementById('resetBtn').addEventListener('click', () => {
    document.getElementById('regionFilter').value = 'ALL';
    document.getElementById('magFilter').value = '4.5';
    document.getElementById('depthFilter').value = 'ALL';
    refreshDashboard();
  });

  refreshDashboard();
}

init();
