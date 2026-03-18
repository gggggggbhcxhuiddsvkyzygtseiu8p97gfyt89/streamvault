// Using TMDB-style placeholder images via picsum with deterministic seeds
const img = (id, w=400, h=225) =>
  `https://picsum.photos/seed/${id}/${w}/${h}`

const portrait = (id, w=260, h=390) =>
  `https://picsum.photos/seed/${id}p/${w}/${h}`

export const GENRES = [
  { id: 'all',      label: 'All' },
  { id: 'action',   label: 'Action' },
  { id: 'drama',    label: 'Drama' },
  { id: 'comedy',   label: 'Comedy' },
  { id: 'sci-fi',   label: 'Sci-Fi' },
  { id: 'thriller', label: 'Thriller' },
  { id: 'horror',   label: 'Horror' },
  { id: 'romance',  label: 'Romance' },
  { id: 'docs',     label: 'Docs' },
]

export const MOVIES = [
  { id:1,  title:'Neon Abyss',      year:2024, rating:'8.2', genre:'sci-fi',   duration:'2h 14m', thumb:img('neon1'),   poster:portrait('neon1'),   hero:img('neon1',1400,700),  description:'In a city where rain never stops, a detective hunts a killer who leaves behind only light.',        cast:['Maya Zhao','Erik Storm','Lana Voss'],   tag:'NEW' },
  { id:2,  title:'Crimson Tide',    year:2023, rating:'7.9', genre:'thriller', duration:'1h 58m', thumb:img('crim2'),   poster:portrait('crim2'),   hero:img('crim2',1400,700),  description:'A submarine crew faces mutiny as nuclear launch orders arrive from opposing commanders.',          cast:['James Ford','Rita Kell','Owen Sharp'],   tag:'TOP 10' },
  { id:3,  title:'Last Summer',     year:2024, rating:'8.6', genre:'drama',    duration:'2h 02m', thumb:img('last3'),   poster:portrait('last3'),   hero:img('last3',1400,700),  description:'Two strangers cross paths every summer for thirty years. A sweeping love story.',               cast:['Sofia Lane','Marco Bell','Ines Park'],   tag:'AWARD' },
  { id:4,  title:'Void Protocol',   year:2024, rating:'7.5', genre:'sci-fi',   duration:'2h 20m', thumb:img('void4'),   poster:portrait('void4'),   hero:img('void4',1400,700),  description:'An astronaut wakes alone on a drifting colony ship with no memory of how she got there.',         cast:['Zara Kim','Paul Vance','Theo Marsh'],   tag:'NEW' },
  { id:5,  title:'The Funnyman',    year:2023, rating:'7.1', genre:'comedy',   duration:'1h 42m', thumb:img('funny5'),  poster:portrait('funny5'),  hero:img('funny5',1400,700), description:'A washed-up comedian accidentally goes viral and must survive sudden overnight fame.',            cast:['Pete Rowe','Clair Sun','Dana Fox'],     tag:null },
  { id:6,  title:'Bloodroot',       year:2024, rating:'8.0', genre:'horror',   duration:'1h 55m', thumb:img('blood6'),  poster:portrait('blood6'),  hero:img('blood6',1400,700), description:'A family inherits a farmhouse. Something beneath it has been waiting for generations.',           cast:['Nina Cross','Sam Holt','Vera Blum'],    tag:'TOP 10' },
  { id:7,  title:'Parallel Lives',  year:2023, rating:'8.4', genre:'drama',    duration:'2h 10m', thumb:img('para7'),   poster:portrait('para7'),   hero:img('para7',1400,700),  description:'Quantum entanglement splits a physicist\'s consciousness across two timelines simultaneously.',   cast:['Leo Crane','Mia Yuen','Frank Oslo'],   tag:'AWARD' },
  { id:8,  title:'Iron Crown',      year:2024, rating:'7.7', genre:'action',   duration:'2h 31m', thumb:img('iron8'),   poster:portrait('iron8'),   hero:img('iron8',1400,700),  description:'The last warlord of a fractured empire must unite enemies before winter destroys them all.',      cast:['Kane Dru','Ada Marsh','Ryo Chen'],     tag:'NEW' },
  { id:9,  title:'Sugar & Venom',   year:2023, rating:'7.3', genre:'romance',  duration:'1h 50m', thumb:img('sugar9'),  poster:portrait('sugar9'),  hero:img('sugar9',1400,700), description:'A food critic and a street chef battle for the same Michelin spot — and each other\'s hearts.',  cast:['Bella Ross','Sam Frey','Clara Metz'],  tag:null },
  { id:10, title:'Dark Matter',     year:2024, rating:'9.0', genre:'sci-fi',   duration:'2h 38m', thumb:img('dark10'),  poster:portrait('dark10'),  hero:img('dark10',1400,700), description:'A physicist discovers a machine that lets him live every version of his life at once.',           cast:['Joel Karn','Alice Wei','Nate Ford'],   tag:'TRENDING' },
  { id:11, title:'The Heist Code',  year:2024, rating:'7.8', genre:'action',   duration:'2h 05m', thumb:img('heis11'),  poster:portrait('heis11'),  hero:img('heis11',1400,700), description:'Five strangers plan the impossible: stealing from a vault inside a moving cargo plane.',          cast:['Troy Bass','Mei Sun','Oscar Lane'],    tag:'TOP 10' },
  { id:12, title:'Papercut',        year:2023, rating:'8.1', genre:'thriller', duration:'1h 44m', thumb:img('pape12'),  poster:portrait('pape12'),  hero:img('pape12',1400,700), description:'An investigative journalist receives manuscripts that predict crimes before they happen.',          cast:['Faye Dunn','Cal Moore','Iris Vega'],   tag:null },
  { id:13, title:'Monsoon Wedding', year:2024, rating:'7.6', genre:'romance',  duration:'2h 00m', thumb:img('mons13'),  poster:portrait('mons13'),  hero:img('mons13',1400,700), description:'A lavish Delhi wedding unravels old secrets — and sparks unexpected new beginnings.',             cast:['Priya Rao','Vik Das','Nisha Patel'],   tag:'NEW' },
  { id:14, title:'Deadzone',        year:2023, rating:'7.4', genre:'horror',   duration:'1h 52m', thumb:img('dead14'),  poster:portrait('dead14'),  hero:img('dead14',1400,700), description:'Radio silence falls over a remote mountain town. One journalist drives in. None come out.',        cast:['Greg Hall','Sue Park','Tom Vance'],    tag:null },
  { id:15, title:'Apollo Never',    year:2024, rating:'8.3', genre:'docs',     duration:'1h 38m', thumb:img('apol15'),  poster:portrait('apol15'),  hero:img('apol15',1400,700), description:'A landmark documentary re-examining NASA\'s most controversial decisions through lost recordings.', cast:['Narrated by Claire Dune'],            tag:'AWARD' },
  { id:16, title:'Midnight Circus', year:2024, rating:'7.9', genre:'drama',    duration:'2h 08m', thumb:img('midc16'),  poster:portrait('midc16'),  hero:img('midc16',1400,700), description:'A travelling circus hides runaway artists, lost souls, and a fortune buried beneath the ring.',    cast:['Mara Stone','Leo Ryd','Cass Bell'],   tag:'TOP 10' },
  { id:17, title:'Override',        year:2024, rating:'7.2', genre:'action',   duration:'1h 59m', thumb:img('over17'),  poster:portrait('over17'),  hero:img('over17',1400,700), description:'A hacker must undo her own malware before it shuts down every hospital system on Earth.',         cast:['Dev Pham','Rila Cruz','Jack Moss'],    tag:'NEW' },
  { id:18, title:'The Grand Lie',   year:2023, rating:'8.5', genre:'thriller', duration:'2h 16m', thumb:img('gran18'),  poster:portrait('gran18'),  hero:img('gran18',1400,700), description:'A diplomat fabricates evidence of peace. Fifteen years later, the truth unravels everything.',    cast:['Elsa Kern','Frank Otto','Sven Bray'],  tag:'AWARD' },
  { id:19, title:'Laugh Track',     year:2024, rating:'6.9', genre:'comedy',   duration:'1h 36m', thumb:img('laug19'),  poster:portrait('laug19'),  hero:img('laug19',1400,700), description:'A studio audience laugh-track operator begins hearing things no one else does on live TV.',       cast:['Ned Colt','Gina Moss','Ray Finn'],    tag:null },
  { id:20, title:'Stardrift',       year:2024, rating:'8.7', genre:'sci-fi',   duration:'2h 45m', thumb:img('star20'),  poster:portrait('star20'),  hero:img('star20',1400,700), description:'Humanity\'s last colony ship drifts toward a black hole. One engineer has 72 hours to fix it.', cast:['Mia Cross','Dan Yule','Ava Korn'],    tag:'TRENDING' },
]

export const FEATURED = MOVIES[9] // Dark Matter as hero

export const ROWS = [
  { id:'trending',  label:'🔥 Trending Now',         items: [10,20,3,7,18,15,2,11].map(id=>MOVIES.find(m=>m.id===id)) },
  { id:'new',       label:'✨ New Releases',          items: [1,4,8,13,17,20,6,10].map(id=>MOVIES.find(m=>m.id===id)) },
  { id:'action',    label:'💥 Action & Thrillers',    items: [8,11,17,2,12,18,1,4].map(id=>MOVIES.find(m=>m.id===id)) },
  { id:'awardwin',  label:'🏆 Award-Winning Films',   items: [3,7,15,18,10,20,16,2].map(id=>MOVIES.find(m=>m.id===id)) },
  { id:'scifi',     label:'🚀 Sci-Fi & Fantasy',      items: [10,20,1,4,7,8,2,17].map(id=>MOVIES.find(m=>m.id===id)) },
  { id:'drama',     label:'🎭 Drama & Romance',       items: [3,7,16,13,9,12,15,5].map(id=>MOVIES.find(m=>m.id===id)) },
]

export const HERO_SLIDES = [10,20,3,1,8].map(id=>MOVIES.find(m=>m.id===id))
