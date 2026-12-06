// Image links for driver headshots, team cars and team logos.
// The images are loaded straight from the official F1 media server
// (media.formula1.com), so no image files are stored in this project.

const BASE = 'https://media.formula1.com/image/upload';
const VERSION = 'v1740000001';

// F1's folder name for each team, keyed by the team name in our database.
const TEAM_FOLDERS = {
    'Alpine': 'alpine',
    'Aston Martin': 'astonmartin',
    'Audi': 'audi',
    'Cadillac': 'cadillac',
    'Ferrari': 'ferrari',
    'Haas': 'haasf1team',
    'McLaren': 'mclaren',
    'Mercedes': 'mercedes',
    'Racing Bulls': 'racingbulls',
    'Red Bull': 'redbullracing',
    'Sauber': 'kicksauber',
    'Williams': 'williams',
};

// F1's ID for each driver: first 3 letters of first and last name + "01".
const DRIVER_IDS = {
    'Alex Albon': 'alealb01',
    'Arvid Lindblad': 'arvlin01',
    'Carlos Sainz': 'carsai01',
    'Charles Leclerc': 'chalec01',
    'Esteban Ocon': 'estoco01',
    'Fernando Alonso': 'feralo01',
    'Franco Colapinto': 'fracol01',
    'Gabriel Bortoleto': 'gabbor01',
    'George Russell': 'georus01',
    'Isack Hadjar': 'isahad01',
    'Jack Doohan': 'jacdoo01',
    'Kimi Antonelli': 'andant01',
    'Lance Stroll': 'lanstr01',
    'Lando Norris': 'lannor01',
    'Lewis Hamilton': 'lewham01',
    'Liam Lawson': 'lialaw01',
    'Max Verstappen': 'maxver01',
    'Nico Hülkenberg': 'nichul01',
    'Oliver Bearman': 'olibea01',
    'Oscar Piastri': 'oscpia01',
    'Pierre Gasly': 'piegas01',
    'Rafael Câmara': 'rafcam01',
    'Ryo Hirakawa': 'ryohir01',
    'Sergio Pérez': 'serper01',
    'Valtteri Bottas': 'valbot01',
    'Yuki Tsunoda': 'yuktsu01',
};

// F1 only has images for 2025 and 2026; anything else uses the 2026 ones.
function imageYear(season) {
    return Number(season) === 2025 ? 2025 : 2026;
}

// A driver who switched teams mid-season is stored as "Red Bull / Racing Bulls".
// The last team listed is the one they finished the season with.
function teamFolder(team) {
    if (!team) return null;
    const current = team.split('/').pop().trim();
    return TEAM_FOLDERS[current] || null;
}

// Headshot. If F1 has no photo for this driver, their server sends a grey silhouette (the d_ part).
export function driverPhoto(name, team, season, width = 440) {
    const year = imageYear(season);
    const folder = teamFolder(team);
    const id = DRIVER_IDS[name];
    const fallback = `d_common:f1:${year}:fallback:driver:${year}fallbackdriverright.webp`;

    if (!folder || !id) {
        return `${BASE}/c_lfill,w_${width}/q_auto/${VERSION}/common/f1/${year}/fallback/driver/${year}fallbackdriverright.webp`;
    }
    return `${BASE}/c_lfill,w_${width}/q_auto/${fallback}/${VERSION}/common/f1/${year}/${folder}/${id}/${year}${folder}${id}right.webp`;
}

// White team logo (show it on a dark background).
export function teamLogo(team, season, width = 96) {
    const year = imageYear(season);
    const folder = teamFolder(team);
    if (!folder) return null;
    return `${BASE}/c_lfill,w_${width}/q_auto/${VERSION}/common/f1/${year}/${folder}/${year}${folder}logowhite.webp`;
}

export function teamCar(team, season, height = 448) {
    const year = imageYear(season);
    const folder = teamFolder(team);
    if (!folder) return null;
    return `${BASE}/c_lfill,h_${height}/q_auto/${VERSION}/common/f1/${year}/${folder}/${year}${folder}carright.webp`;
}

// Picks one of the 2026 teams at random, for the car on the home page.
export function randomCar() {
    const teams = ['Alpine', 'Aston Martin', 'Audi', 'Cadillac', 'Ferrari', 'Haas',
        'McLaren', 'Mercedes', 'Racing Bulls', 'Red Bull', 'Williams'];
    const team = teams[Math.floor(Math.random() * teams.length)];
    return { team, car: teamCar(team, 2026), logo: teamLogo(team, 2026) };
}
