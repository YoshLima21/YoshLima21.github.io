/* ==========================================================
   Talks, posters, workshops and performances
   Edit this file to add or change events. Three small tables:
   PLACES  (one row per city)
   PROJECTS (names used in the Project filter)
   EVENTS  (one row per event, pointing to a place and a project)
   To add an event, copy one EVENTS line and change it.
   - date:  what is shown, e.g. "Nov 2024", "2026", "Ongoing" or "TBD"
   - year:  a number for the Year filter (null if ongoing or not known)
   - kind:  "Talk or poster" or "Workshop or performance"
   - place: a key from PLACES (null if not known yet)
   - project: a project title from projects.js (null if none), or a
              list like ["Meeting of Minds", "Diabelli 200"].
              The event then also appears on that project's page.
              Events whose title mentions a project's "match" words
              are linked to that project automatically.
   To add a city, add a PLACES line with its latitude and longitude.
   ========================================================== */

const PLACES = {
  berlin:      { city: "Berlin",          country: "Germany",       lat: 52.520,  lng: 13.405 },
  julich:      { city: "Jülich",          country: "Germany",       lat: 50.922,  lng: 6.361 },
  brussels:    { city: "Brussels",        country: "Belgium",       lat: 50.850,  lng: 4.352 },
  houston:     { city: "Houston",         country: "United States", lat: 29.760,  lng: -95.370 },
  huntsville:  { city: "Huntsville, TX",  country: "United States", lat: 30.724,  lng: -95.551 },
  washington:  { city: "Washington, DC",  country: "United States", lat: 38.907,  lng: -77.037 },
  alexandria:  { city: "Alexandria, VA",  country: "United States", lat: 38.805,  lng: -77.047 },
  monterrey:   { city: "Monterrey",       country: "Mexico",        lat: 25.687,  lng: -100.316 },
  baltimore:   { city: "Baltimore",       country: "United States", lat: 39.290,  lng: -76.612 },
  sanfrancisco:{ city: "San Francisco",   country: "United States", lat: 37.775,  lng: -122.419 },
  florence:    { city: "Florence",        country: "Italy",         lat: 43.770,  lng: 11.256 }
};

const PROJECTS = [
  "EEG microstates", "The Slowest Wave", "Brain on Nature", "Diabelli 200",
  "Music in Medicine", "Meeting of Minds", "Brainiverse", "Brain on Acting",
  "Window into the Creative Mind", "SoMo Library", "Neural Serenades",
  "The Flock", "La Catrina Monarca", "Brain on Wine", "Flamenco"
];

const EVENTS = [
  { date: "Jul 2026", year: 2026, kind: "Workshop or performance", place: "houston",  project: "Brainiverse",
    title: "Brainstorm in Color: Live Brainwave Art Experience", detail: "World Brain Day at Children's Museum Houston, organized with the BRAIN-AccelNet Student Network." },
  { date: "Nov 2025", year: 2025, kind: "Workshop or performance", place: "sanfrancisco", project: "La Catrina Monarca",
    title: "La Catrina Monarca", detail: "Sandler Auditorium, UCSF, San Francisco." },
  { date: "Oct 2025", year: 2025, kind: "Workshop or performance", place: "houston",  project: "La Catrina Monarca",
    title: "La Catrina Monarca", detail: "University of Houston." },
  { date: "TBD",      year: null, kind: "Workshop or performance", place: "baltimore", project: "Flamenco",
    title: "No More Carmens", detail: "Flamenco performance by Gabriela Estrada, UMBC, Baltimore." },
  { date: "TBD",      year: null, kind: "Workshop or performance", place: "florence", project: "The Flock",
    title: "The Flock", detail: "With Jodi Lomask and Capacitor, Florence." },
  { date: "2026",     year: 2026, kind: "Talk or poster", place: "berlin",     project: "Brain on Nature",
    title: "MoBI 2026, Berlin", detail: "Poster on the nature-exposure Mobile Brain-Body Imaging study." },
  { date: "2026",     year: 2026, kind: "Talk or poster", place: null,         project: "EEG microstates",
    title: "Neural Dynamics of Creativity Revealed by EEG Microstates in Real-World Artistic Contexts", detail: "Lima-Carmona & Contreras-Vidal." },
  { date: "2025",     year: 2025, kind: "Talk or poster", place: "brussels",   project: null,
    title: "EBRAINS Summit 2025", detail: "Speaker." },
  { date: "Nov 2024", year: 2024, kind: "Talk or poster", place: "julich",     project: null,
    title: "Exploring Neural Dynamics with Modern Advanced Neuroengineering Tools: An ECoG Case Study", detail: "Advanced Neural Data Analysis and Neuroinformatics, Jülich, Germany." },
  { date: "Nov 2024", year: 2024, kind: "Talk or poster", place: "houston",    project: null,
    title: "Decoding the language of the spinal cord sensorimotor networks using non-invasive electrospinography", detail: "Das et al. Mission Connect, TIRR, Houston." },
  { date: "Sep 2024", year: 2024, kind: "Talk or poster", place: "alexandria", project: null,
    title: "NeuroHumanities poster", detail: "NSF EEC Grantees Conference, Alexandria, VA." },
  { date: "2024",     year: 2024, kind: "Talk or poster", place: "houston",    project: "Brain on Acting",
    title: "Shared neural dynamics of actor-actor dyads during an acted scene", detail: "InterfaceRice 2024." },
  { date: "2023",     year: 2023, kind: "Talk or poster", place: "washington", project: "Brain on Acting",
    title: "Shared neural dynamics of actor-actor dyads during an acted scene", detail: "Society for Neuroscience 2023, Washington, DC." },

  { date: "Jan 2025", year: 2025, kind: "Workshop or performance", place: "huntsville", project: "Meeting of Minds",
    title: "Meeting of the Minds", detail: "Huntsville, TX." },
  { date: "Oct 2024", year: 2024, kind: "Workshop or performance", place: "houston",    project: "Diabelli 200",
    title: "Diabelli 200", detail: "With The Musiqa and HISD, Houston." },
  { date: "Sep 2024", year: 2024, kind: "Workshop or performance", place: "monterrey",  project: "Meeting of Minds",
    title: "Meeting of the Minds", detail: "MARCO Museum, Monterrey." },
  { date: "May 2024", year: 2024, kind: "Workshop or performance", place: "washington", project: null,
    title: "Mobile Brain-Body Imaging Workshop", detail: "Music, Brain Health, and Dementia Summit, Washington, DC." },
  { date: "2024",     year: 2024, kind: "Workshop or performance", place: "houston",    project: "Meeting of Minds",
    title: "Meeting of the Minds", detail: "InterfaceRice." },
  { date: "2024",     year: 2024, kind: "Workshop or performance", place: "washington", project: "Meeting of Minds",
    title: "Meeting of the Minds", detail: "Music, Brain Health and Dementia Summit." },
  { date: "Ongoing",  year: null, kind: "Workshop or performance", place: "houston",    project: null,
    title: "Hands-on workshops", detail: "Mobile Brain-Body Imaging, hyperscanning and Lab Streaming Layer, for students in NSF REU and NIH mentoring programs." }
];
