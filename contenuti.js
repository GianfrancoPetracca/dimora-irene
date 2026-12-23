// CONTENUTI DEL SITO DIMORA IRENE
// Cambia solo il testo tra virgolette. Non togliere virgolette, virgole o parentesi.
// whatsapp: 39 seguito dal tuo numero, senza + e senza spazi.
// email: l'indirizzo dove ricevere le richieste via email.
// testi: "it" italiano, "en" inglese. mete: lat/lon si copiano da Google Maps.
const CONTENUTI = {
  "whatsapp": "393282781717",
  "email": "dimorairene.crispiano@gmail.com",
  "cin": "da inserire",
  "fotoTerrazzo": "",
  "testi": {
    "contattaci": {
      "it": "Contattaci",
      "en": "Contact us"
    },
    "dormire_sotto_un_cielo": {
      "it": "Dormire sotto un cielo di pietra, nel cuore di un borgo pugliese.",
      "en": "Sleep beneath a sky of stone, in the heart of an old Apulian village."
    },
    "tufo_tagliato_a_mano": {
      "it": "Tufo tagliato a mano dal monte. Volte che si aprono come stelle. Fuori, il silenzio del borgo.",
      "en": "Tufa stone cut by hand from the hill. Vaults that open like stars. Outside, the quiet of the village."
    },
    "una_casa_che_porta": {
      "it": "Una casa che porta un nome",
      "en": "A house that carries a name"
    },
    "qui_sotto_queste_volte": {
      "it": "Qui, sotto queste volte, è nata nonna Irene. Il suo nome è passato a mia sorella e oggi è il nome di questa casa. Ogni pietra è tornata al suo posto con la cura che si riserva ai ricordi più cari.",
      "en": "Under these vaults my grandmother Irene was born. Her name passed to my sister, and today it is the name of this house. Every stone has been set back in place with the care we keep for our dearest memories."
    },
    "volta_a_stella": {
      "it": "Volta a stella",
      "en": "Star vault"
    },
    "alza_lo_sguardo_quattro": {
      "it": "Alza lo sguardo: quattro vele di tufo si incontrano al centro e disegnano una stella. Pietra bianca e gialla, lavorata a mano e lasciata respirare.",
      "en": "Look up: four sails of tufa meet at the centre and draw a star. White and golden stone, worked by hand and left to breathe."
    },
    "doppia_stella": {
      "it": "Doppia stella",
      "en": "Double star"
    },
    "nella_stanza_principale_la": {
      "it": "Nella stanza principale la stella si moltiplica: un disegno dentro l’altro, che cambia colore con la luce del giorno.",
      "en": "In the main room the star multiplies: one pattern within another, changing colour with the light of the day."
    },
    "voltine_a_botte": {
      "it": "Voltine a botte",
      "en": "Little barrel vaults"
    },
    "due_piccole_volte_a": {
      "it": "Due piccole volte a botte avvolgono il bagno come un guscio di pietra calda.",
      "en": "Two small barrel vaults wrap the bathroom like a shell of warm stone."
    },
    "scavata_nel_monte": {
      "it": "Scavata nel monte",
      "en": "Carved into the hill"
    },
    "il_piano_inferiore_entra": {
      "it": "Il piano inferiore entra nella roccia viva. Da qui sono usciti i blocchi di tufo che oggi formano tutte le volte della casa. La dimora è fatta, letteralmente, della terra su cui poggia.",
      "en": "The lower floor reaches into the living rock. The tufa blocks quarried here became every vault in the house. The home is made, quite literally, of the ground it stands on."
    },
    "gli_spazi": {
      "it": "Gli spazi",
      "en": "The spaces"
    },
    "piano_rialzato": {
      "it": "Piano rialzato",
      "en": "Raised ground floor"
    },
    "fino_a_4_ospiti": {
      "it": "Fino a 4 ospiti",
      "en": "Up to 4 guests"
    },
    "soggiorno_cucina_in_pietra": {
      "it": "Soggiorno, cucina in pietra, camere e bagno: tutto sotto le stelle di tufo.",
      "en": "Living room, stone kitchen, bedrooms and bathroom: all beneath the tufa stars."
    },
    "foto_di_esempio_terrazzo": {
      "it": "Foto di esempio: terrazzo",
      "en": "Sample photo: terrace"
    },
    "il_terrazzo": {
      "it": "Il terrazzo",
      "en": "The terrace"
    },
    "solo_per_voi": {
      "it": "Solo per voi",
      "en": "Just for you"
    },
    "un_piccolo_cortile_segreto": {
      "it": "Un piccolo cortile segreto tra i muri del borgo. Il caffè al mattino, il cielo vero la sera.",
      "en": "A small secret courtyard among the village walls. Coffee in the morning, the real sky at night."
    },
    "piano_seminterrato": {
      "it": "Piano seminterrato",
      "en": "Lower floor"
    },
    "in_arrivo_altri_2": {
      "it": "In arrivo, altri 2 ospiti",
      "en": "Coming soon, 2 more guests"
    },
    "una_camera_e_un": {
      "it": "Una camera e un bagno dentro la roccia. Presto disponibile.",
      "en": "A bedroom and a bathroom inside the rock. Available soon."
    },
    "quattro_materiali_niente_di": {
      "it": "Quattro materiali, niente di più",
      "en": "Four materials, nothing more"
    },
    "intonaco_materico": {
      "it": "Intonaco materico",
      "en": "Textured plaster"
    },
    "pietra_a_vista": {
      "it": "Pietra a vista",
      "en": "Exposed stone"
    },
    "legno_chiaro_e_corda": {
      "it": "Legno chiaro e corda",
      "en": "Light wood and rope"
    },
    "tessuto_a_trama_morbida": {
      "it": "Tessuto a trama morbida",
      "en": "Soft-weave fabrics"
    },
    "in_casa_trovi": {
      "it": "In casa trovi",
      "en": "In the house"
    },
    "tutto_il_necessario_per": {
      "it": "Tutto il necessario per sentirti a casa. Niente di superfluo.",
      "en": "Everything you need to feel at home. Nothing more."
    },
    "aria_condizionata_e_riscaldamento": {
      "it": "Aria condizionata e riscaldamento",
      "en": "Air conditioning and heating"
    },
    "cucina_attrezzata_piano_cottura": {
      "it": "Cucina attrezzata: piano cottura, forno, frigorifero, stoviglie",
      "en": "Equipped kitchen: hob, oven, fridge, tableware"
    },
    "macchina_del_caffe": {
      "it": "Macchina del caffè",
      "en": "Coffee machine"
    },
    "biancheria_da_letto_e": {
      "it": "Biancheria da letto e asciugamani",
      "en": "Bed linen and towels"
    },
    "set_di_cortesia_per": {
      "it": "Set di cortesia per il bagno",
      "en": "Bathroom toiletries"
    },
    "asciugacapelli": {
      "it": "Asciugacapelli",
      "en": "Hairdryer"
    },
    "lavatrice": {
      "it": "Lavatrice",
      "en": "Washing machine"
    },
    "ferro_da_stiro": {
      "it": "Ferro da stiro",
      "en": "Iron"
    },
    "culla_o_seggiolone_su": {
      "it": "Culla o seggiolone su richiesta",
      "en": "Cot or high chair on request"
    },
    "terrazzo_con_tavolo_e": {
      "it": "Terrazzo con tavolo e sedie",
      "en": "Terrace with table and chairs"
    },
    "parcheggio_in_strada_o": {
      "it": "Parcheggio in strada o nelle vicinanze",
      "en": "Street parking or nearby"
    },
    "accoglienza_di_persona": {
      "it": "Accoglienza di persona",
      "en": "Personal welcome"
    },
    "prima_e_dopo": {
      "it": "Prima e dopo",
      "en": "Before and after"
    },
    "trascina_e_guarda_la": {
      "it": "Trascina e guarda la casa tornare a vivere.",
      "en": "Drag and watch the house come back to life."
    },
    "prima": {
      "it": "Prima",
      "en": "Before"
    },
    "dopo": {
      "it": "Dopo",
      "en": "After"
    },
    "vieni_a_trovarci": {
      "it": "Vieni a trovarci",
      "en": "Come and stay"
    },
    "scegli_le_date_e": {
      "it": "Scegli le date e scrivici: rispondiamo noi, di persona, su WhatsApp. Nessuna commissione, nessun intermediario.",
      "en": "Choose your dates and write to us: we reply in person, on WhatsApp. No fees, no middlemen."
    },
    "il_tuo_nome": {
      "it": "Il tuo nome",
      "en": "Your name"
    },
    "date_del_soggiorno": {
      "it": "Date del soggiorno",
      "en": "Dates of stay"
    },
    "ospiti": {
      "it": "Ospiti",
      "en": "Guests"
    },
    "il_messaggio_che_invierai": {
      "it": "Il messaggio che invierai",
      "en": "The message you’ll send"
    },
    "qualsiasi_richiesta_particolare_verra": {
      "it": "Qualsiasi richiesta particolare verrà gestita in seguito",
      "en": "Any special requests will be arranged afterwards"
    },
    "richiedi_su_whatsapp": {
      "it": "Richiedi su WhatsApp",
      "en": "Request on WhatsApp"
    },
    "oppure_scrivici_via_email": {
      "it": "Oppure scrivici via email",
      "en": "Or email us"
    },
    "tutto_intorno": {
      "it": "Tutto intorno",
      "en": "All around"
    },
    "crispiano_e_al_centro": {
      "it": "Crispiano è al centro di tutto. Tocca una meta per scoprirla.",
      "en": "Crispiano sits at the heart of it all. Tap a place to discover it."
    }
  },
  "mete": [
    {
      "nome": "Martina Franca",
      "lat": 40.7046,
      "lon": 17.3376,
      "minuti": 20,
      "it": "Barocco bianco, vicoli eleganti e il festival d’opera d’estate. Da assaggiare: il capocollo.",
      "en": "White baroque, elegant alleys and a summer opera festival. Must try: capocollo.",
      "lato": "sinistra",
      "scritta": [
        -9,
        4
      ]
    },
    {
      "nome": "Alberobello",
      "lat": 40.7823,
      "lon": 17.2376,
      "minuti": 35,
      "it": "I trulli patrimonio UNESCO: un paese di coni di pietra unico al mondo.",
      "en": "The UNESCO-listed trulli: a village of stone cones like nowhere else.",
      "lato": "sinistra",
      "scritta": [
        -9,
        -2
      ]
    },
    {
      "nome": "Locorotondo",
      "lat": 40.7545,
      "lon": 17.3254,
      "minuti": 30,
      "it": "Un borgo bianco e circolare affacciato sui vigneti. Il tramonto è d’obbligo.",
      "en": "A round white village above the vineyards. Stay for sunset.",
      "lato": "centro",
      "scritta": [
        0,
        -12
      ]
    },
    {
      "nome": "Cisternino",
      "lat": 40.7416,
      "lon": 17.4254,
      "minuti": 40,
      "it": "Tra i borghi più belli d’Italia, famoso per i fornelli pronti: scegli la carne dal macellaio e te la cuociono sul momento.",
      "en": "One of Italy’s most beautiful villages, famous for its butcher-grills: pick your meat and they cook it on the spot.",
      "lato": "centro",
      "scritta": [
        0,
        20
      ]
    },
    {
      "nome": "Ostuni",
      "lat": 40.7287,
      "lon": 17.5766,
      "minuti": 50,
      "it": "La città bianca, arroccata sulla collina con il mare all’orizzonte.",
      "en": "The White City, perched on a hill with the sea on the horizon.",
      "lato": "destra",
      "scritta": [
        9,
        4
      ]
    },
    {
      "nome": "Taranto",
      "lat": 40.4643,
      "lon": 17.2473,
      "minuti": 25,
      "it": "Il MArTA con gli ori di Taranto, la città vecchia sull’isola e il ponte girevole.",
      "en": "The MArTA museum and its gold, the old town on its island and the swing bridge.",
      "lato": "destra",
      "scritta": [
        9,
        4
      ]
    },
    {
      "nome": "Grottaglie",
      "lat": 40.5364,
      "lon": 17.4303,
      "minuti": 30,
      "it": "Il quartiere delle ceramiche, con le botteghe aperte e gli artigiani al lavoro.",
      "en": "The ceramics quarter, with open workshops and artisans at work.",
      "lato": "destra",
      "scritta": [
        9,
        4
      ]
    },
    {
      "nome": "Massafra",
      "lat": 40.5882,
      "lon": 17.1156,
      "minuti": 25,
      "it": "Gravine e chiese rupestri: canyon di pietra da percorrere a piedi.",
      "en": "Ravines and rock-cut churches: stone canyons to explore on foot.",
      "lato": "sinistra",
      "scritta": [
        -9,
        4
      ]
    },
    {
      "nome": "Matera",
      "lat": 40.6658,
      "lon": 16.6034,
      "minuti": 60,
      "it": "I Sassi: l’escursione di un giorno che nessuno dimentica.",
      "en": "The Sassi: a day trip no one forgets.",
      "lato": "destra",
      "scritta": [
        9,
        4
      ]
    },
    {
      "nome": "Polignano a Mare",
      "lat": 40.9967,
      "lon": 17.2181,
      "minuti": 60,
      "it": "Case sulla scogliera e il mare che entra in città.",
      "en": "Houses on the cliffs and the sea flowing into town.",
      "lato": "sinistra",
      "scritta": [
        -9,
        4
      ]
    },
    {
      "nome": "Monopoli",
      "lat": 40.9505,
      "lon": 17.301,
      "minuti": 55,
      "it": "Un porto antico, il centro storico bianco e calette tra gli scogli.",
      "en": "An old harbour, a white historic centre and coves among the rocks.",
      "lato": "destra",
      "scritta": [
        9,
        4
      ]
    },
    {
      "nome": "Marina di Pulsano",
      "lat": 40.3848,
      "lon": 17.3839,
      "minuti": 35,
      "it": "Spiagge ioniche di sabbia fine e acqua cristallina.",
      "en": "Ionian beaches of fine sand and crystal-clear water.",
      "lato": "destra",
      "scritta": [
        9,
        4
      ]
    },
    {
      "nome": "Castellaneta Marina",
      "lat": 40.4292,
      "lon": 16.94,
      "minuti": 45,
      "it": "Lunghe spiagge e pinete affacciate sullo Ionio.",
      "en": "Long beaches and pine woods on the Ionian Sea.",
      "lato": "centro",
      "scritta": [
        0,
        20
      ]
    },
    {
      "nome": "Aeroporto di Brindisi",
      "lat": 40.6566,
      "lon": 17.9473,
      "minuti": 60,
      "it": "Il più vicino, con voli nazionali e internazionali.",
      "en": "The nearest, with domestic and international flights.",
      "lato": "sinistra",
      "scritta": [
        -9,
        -10
      ],
      "aereo": true,
      "nome_en": "Brindisi Airport"
    },
    {
      "nome": "Aeroporto di Bari",
      "lat": 41.1372,
      "lon": 16.762,
      "minuti": 75,
      "it": "Il principale scalo della Puglia.",
      "en": "Apulia’s main airport.",
      "lato": "destra",
      "scritta": [
        9,
        4
      ],
      "aereo": true,
      "nome_en": "Bari Airport"
    },
    {
      "nome": "Grotte di Castellana",
      "lat": 40.8784,
      "lon": 17.1644,
      "minuti": 45,
      "it": "Un percorso sotto terra tra stalattiti e stalagmiti, fino alla spettacolare Grotta Bianca, tutta di alabastro.",
      "en": "An underground route among stalactites and stalagmites, ending at the spectacular Grotta Bianca, pure white alabaster.",
      "lato": "sinistra",
      "scritta": [
        -9,
        4
      ]
    }
  ]
};
