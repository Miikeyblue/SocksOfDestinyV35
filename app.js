window.addEventListener('DOMContentLoaded', () => {

// Socks of Destiny - Full build (wheel + turns + dice + steal trivia)
// NOTE: This is a simplified "works-first" full version built on the stable wheel baseline.

const DEFAULT_PLAYERS = ["Mike", "Emma", "Charlotte", "Harriet", "Callum", "Ethan", "Alina", "Isobelle", "Ben", "Tyler", "Chloe", "Keira", "Dan", "Kelly", "Fiona", "Nick", "Joe", "Jamie", "Abby"];
const SOCK_PHRASES = ["Choose your socks like you\u2019re defusing a bomb.", "Select your socks. Regret will follow shortly.", "Pick a pair. Lie to everyone about how good they are.", "Choose wisely. Or don\u2019t. This is Christmas.", "Pick your socks. Pretend it was always your plan.", "Choose a pair and act confident. Nobody can tell.", "Grab your socks. Smile like you didn\u2019t just choose chaos.", "Pick a pair. You\u2019re one step closer to betrayal.", "Choose socks. Hide your emotions. Weaponise your face.", "Select your pair. The table is judging you already.", "Pick socks. Commit. And remember: no refunds.", "Choose a pair. Your dignity is on layaway.", "Pick your socks. Then act like they\u2019re designer.", "Choose a pair. This is the start of your villain arc.", "Pick socks. Christmas spirit, but make it feral.", "Choose your socks like you\u2019re auditioning for drama.", "Pick a pair. Whisper \u201cworth it\u201d to yourself.", "Choose socks. You\u2019re basically gambling with fabric.", "Pick a pair. Keep eye contact. Assert dominance.", "Choose socks. The fate of the spot prizes *may* be inside."];
const NEXT_CONTENDER = ["Tap to summon the next contender.", "Tap to unleash the next victim.", "Tap for the next brave soul.", "Tap to rotate the chaos.", "Tap to pick who suffers next.", "Tap to roll the next human into the arena.", "Tap to continue the nonsense.", "Tap to nominate the next legend.", "Tap to drag another name into the spotlight.", "Tap to feed the wheel another sacrifice.", "Tap to pick the next sock goblin.", "Tap for the next contestant. May the odds be rude.", "Tap to send someone else into the storm.", "Tap to proceed. Apologies in advance.", "Tap to continue. Christmas is cancelled anyway.", "Tap to call the next one up.", "Tap to pick who\u2019s about to get stitched up.", "Tap for the next turn. No whining.", "Tap to choose the next contender. Try not to laugh.", "Tap to continue. Somebody\u2019s about to get robbed."];
const TURN_PHRASES = ["The Dice Decides. Step up.", "Time to roll. Consequences pending.", "Roll the dice. Choose violence.", "Your turn. Try not to embarrass the family.", "Roll it. Let fate do the dirty work.", "Roll the dice. Pretend you\u2019re innocent.", "Your move. The socks are watching.", "Roll up. Betray someone politely.", "Roll the dice. No takesies-backsies.", "Your turn. May your poker face survive.", "Roll it. Christmas spirit is optional.", "Roll the dice. Chaos is mandatory.", "Step up. The dice wants drama.", "Roll. Then act shocked at the result.", "Your turn. The table demands entertainment.", "Roll the dice. Be someone\u2019s origin story.", "Roll it. Fabric-based warfare begins.", "Your turn. Don\u2019t be nice.", "Roll the dice. Make it iconic.", "Roll it. May your socks be\u2026 suspicious."];
const ADULT_TRIVIA = [{"q": "What is the capital of Scotland?", "choices": ["Edinburgh", "Glasgow", "Aberdeen", "Dundee"], "a": 0}, {"q": "What does 'NHS' stand for?", "choices": ["National Health Service", "Northern Health System", "National Help Scheme", "New Health Standards"], "a": 0}, {"q": "Which motorway circles London?", "choices": ["M25", "M1", "M6", "M4"], "a": 0}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What temperature does water boil at (°C)?", "choices": ["100", "90", "80", "110"], "a": 0}, {"q": "Which is a traditional roast dinner side in the UK?", "choices": ["Yorkshire pudding", "Tortilla", "Croissant", "Sushi"], "a": 0}, {"q": "Which UK city has the nickname 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "Which is a UK currency?", "choices": ["Pound", "Euro", "Dollar", "Yen"], "a": 0}, {"q": "Which day is Christmas Day?", "choices": ["25 December", "24 December", "26 December", "31 December"], "a": 0}, {"q": "What is the large clock tower often associated with the name 'Big Ben'?", "choices": ["Elizabeth Tower", "Clock Tower", "Victoria Tower", "London Tower"], "a": 0}, {"q": "Which country is NOT part of the UK?", "choices": ["Ireland", "Wales", "Scotland", "England"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What do you call the day after Christmas Day in the UK?", "choices": ["Boxing Day", "Second Christmas", "Gift Day", "Leftovers Day"], "a": 0}, {"q": "Which is the longest river in the UK?", "choices": ["Severn", "Thames", "Trent", "Mersey"], "a": 0}, {"q": "Which is the correct spelling for the UK emergency number?", "choices": ["999", "911", "112", "000"], "a": 0}, {"q": "Which band sang 'Wonderwall'?", "choices": ["Oasis", "Blur", "Pulp", "The Verve"], "a": 0}, {"q": "Which is a UK TV licence you need for live TV?", "choices": ["TV Licence", "Sky Pass", "BBC Token", "Aerial Permit"], "a": 0}, {"q": "What is the capital of Wales?", "choices": ["Cardiff", "Swansea", "Newport", "Wrexham"], "a": 0}, {"q": "What is the name of the UK flag?", "choices": ["Union Jack", "St George's Cross", "Tricolour", "Stars and Stripes"], "a": 0}, {"q": "How many players are on the pitch for one football team?", "choices": ["11", "10", "12", "9"], "a": 0}, {"q": "Which planet is known as the Red Planet?", "choices": ["Mars", "Venus", "Jupiter", "Mercury"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What do you call an animal that eats both plants and meat?", "choices": ["Omnivore", "Herbivore", "Carnivore", "Insectivore"], "a": 0}, {"q": "Which is the largest mammal?", "choices": ["Blue whale", "Elephant", "Giraffe", "Great white shark"], "a": 0}, {"q": "Which instrument has 88 keys?", "choices": ["Piano", "Guitar", "Violin", "Drums"], "a": 0}, {"q": "What is the capital of France?", "choices": ["Paris", "Lyon", "Marseille", "Nice"], "a": 0}, {"q": "Which gas do plants absorb from the air?", "choices": ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"], "a": 0}, {"q": "What is the name of the wizard school in Harry Potter?", "choices": ["Hogwarts", "Durmstrang", "Beauxbatons", "Rivendell"], "a": 0}, {"q": "What is the UK's national flower for England?", "choices": ["Rose", "Thistle", "Daffodil", "Shamrock"], "a": 0}, {"q": "Which metal is liquid at room temperature?", "choices": ["Mercury", "Iron", "Aluminium", "Copper"], "a": 0}, {"q": "How many pounds are in a stone?", "choices": ["14", "10", "12", "16"], "a": 0}, {"q": "Which is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "Which day comes after Friday?", "choices": ["Saturday", "Sunday", "Thursday", "Monday"], "a": 0}, {"q": "What is 9 x 9?", "choices": ["81", "72", "99", "90"], "a": 0}, {"q": "In the UK, which side of the road do people drive on?", "choices": ["Left", "Right", "Either", "Middle"], "a": 0}, {"q": "What is the capital of Ireland?", "choices": ["Dublin", "Cork", "Belfast", "Galway"], "a": 0}, {"q": "Which is a primary colour?", "choices": ["Red", "Pink", "Brown", "Grey"], "a": 0}, {"q": "What is the smallest prime number?", "choices": ["2", "1", "3", "5"], "a": 0}, {"q": "How many bones are in the adult human body (approx)?", "choices": ["206", "106", "306", "406"], "a": 0}, {"q": "Which city is the capital of England?", "choices": ["London", "Manchester", "Birmingham", "Leeds"], "a": 0}, {"q": "Which UK city is famous for the Beatles?", "choices": ["Liverpool", "Sheffield", "Oxford", "Newcastle"], "a": 0}, {"q": "Which city is known for its canals in the UK?", "choices": ["Birmingham", "Plymouth", "Derby", "Carlisle"], "a": 0}, {"q": "Which UK city has the Angel of the North nearby?", "choices": ["Newcastle", "Exeter", "Norwich", "Cambridge"], "a": 0}, {"q": "Which UK city is home to the University of Oxford?", "choices": ["Oxford", "York", "Bath", "Brighton"], "a": 0}, {"q": "Which UK city is home to the University of Cambridge?", "choices": ["Cambridge", "Leicester", "Reading", "Sunderland"], "a": 0}, {"q": "What is the capital of Germany?", "choices": ["Budapest", "Brussels", "Rome", "Berlin"], "a": 3}, {"q": "What is the capital of Spain?", "choices": ["Canberra", "Madrid", "Ankara", "Warsaw"], "a": 1}, {"q": "What is the capital of Italy?", "choices": ["Stockholm", "Rome", "Vienna", "Madrid"], "a": 1}, {"q": "What is the capital of Portugal?", "choices": ["Rome", "Ankara", "Lisbon", "Washington, D.C."], "a": 2}, {"q": "What is the capital of Netherlands?", "choices": ["Prague", "Dublin", "Amsterdam", "Vienna"], "a": 2}, {"q": "What is the capital of Belgium?", "choices": ["Ottawa", "Brussels", "Washington, D.C.", "Budapest"], "a": 1}, {"q": "What is the capital of Sweden?", "choices": ["Amsterdam", "Copenhagen", "Oslo", "Stockholm"], "a": 3}, {"q": "What is the capital of Norway?", "choices": ["Copenhagen", "Vienna", "Oslo", "Budapest"], "a": 2}, {"q": "What is the capital of Denmark?", "choices": ["Rome", "Brussels", "Copenhagen", "Budapest"], "a": 2}, {"q": "What is the capital of Greece?", "choices": ["Washington, D.C.", "Vienna", "Athens", "Madrid"], "a": 2}, {"q": "What is the capital of Poland?", "choices": ["Prague", "Athens", "Warsaw", "Canberra"], "a": 2}, {"q": "What is the capital of Austria?", "choices": ["Amsterdam", "Wellington", "Berlin", "Vienna"], "a": 3}, {"q": "What is the capital of Switzerland?", "choices": ["Madrid", "Budapest", "Bern", "Berlin"], "a": 2}, {"q": "What is the capital of Czechia?", "choices": ["Oslo", "Budapest", "Bern", "Prague"], "a": 3}, {"q": "What is the capital of Hungary?", "choices": ["Athens", "Ankara", "Amsterdam", "Budapest"], "a": 3}, {"q": "What is the capital of Turkey?", "choices": ["Wellington", "Copenhagen", "Ankara", "Amsterdam"], "a": 2}, {"q": "What is the capital of Ireland?", "choices": ["Dublin", "Rome", "Berlin", "Warsaw"], "a": 0}, {"q": "What is the capital of USA?", "choices": ["Stockholm", "Ottawa", "Washington, D.C.", "Amsterdam"], "a": 2}, {"q": "What is the capital of Canada?", "choices": ["Berlin", "Copenhagen", "Athens", "Ottawa"], "a": 3}, {"q": "What is the capital of Australia?", "choices": ["Canberra", "Lisbon", "Ankara", "Ottawa"], "a": 0}, {"q": "What is the capital of New Zealand?", "choices": ["Bern", "Wellington", "Washington, D.C.", "Madrid"], "a": 1}, {"q": "What is 6 × 2?", "choices": ["6", "24", "12", "21"], "a": 2}, {"q": "What is 10 × 10?", "choices": ["88", "100", "97", "112"], "a": 1}, {"q": "What is 7 × 11?", "choices": ["65", "68", "80", "77"], "a": 3}, {"q": "What is 10 × 7?", "choices": ["82", "70", "73", "61"], "a": 1}, {"q": "What is 8 × 3?", "choices": ["21", "24", "36", "12"], "a": 1}, {"q": "What is 2 × 7?", "choices": ["8", "11", "5", "14"], "a": 3}, {"q": "What is 5 × 3?", "choices": ["15", "18", "21", "3"], "a": 0}, {"q": "What is 2 × 5?", "choices": ["13", "22", "10", "4"], "a": 2}, {"q": "What is 3 × 6?", "choices": ["27", "18", "30", "6"], "a": 1}, {"q": "What is 8 × 9?", "choices": ["72", "81", "63", "60"], "a": 0}, {"q": "What is 7 × 9?", "choices": ["69", "60", "63", "54"], "a": 2}, {"q": "What is 5 × 3?", "choices": ["12", "15", "18", "27"], "a": 1}, {"q": "What is 8 × 6?", "choices": ["48", "42", "39", "36"], "a": 0}, {"q": "What is 6 × 6?", "choices": ["24", "36", "42", "45"], "a": 1}, {"q": "What is 5 × 6?", "choices": ["30", "39", "27", "18"], "a": 0}, {"q": "What is 12 × 11?", "choices": ["144", "132", "126", "120"], "a": 1}, {"q": "What is 6 × 6?", "choices": ["33", "36", "27", "30"], "a": 1}, {"q": "What is 4 × 4?", "choices": ["16", "7", "22", "25"], "a": 0}, {"q": "What is 2 × 10?", "choices": ["20", "26", "23", "17"], "a": 0}, {"q": "What is 2 × 6?", "choices": ["18", "12", "21", "15"], "a": 1}, {"q": "What is 2 × 12?", "choices": ["12", "24", "30", "21"], "a": 1}, {"q": "What is 12 × 12?", "choices": ["150", "144", "132", "138"], "a": 1}, {"q": "What is 12 × 6?", "choices": ["72", "60", "63", "84"], "a": 0}, {"q": "What is 8 × 11?", "choices": ["91", "97", "88", "94"], "a": 2}, {"q": "What is 9 × 7?", "choices": ["66", "63", "57", "75"], "a": 1}, {"q": "What is 9 × 5?", "choices": ["57", "48", "45", "51"], "a": 2}, {"q": "What is 4 × 4?", "choices": ["10", "13", "16", "25"], "a": 2}, {"q": "What is 11 × 6?", "choices": ["60", "66", "54", "57"], "a": 1}, {"q": "What is 2 × 6?", "choices": ["12", "0", "18", "15"], "a": 0}, {"q": "What is 11 × 2?", "choices": ["13", "16", "19", "22"], "a": 3}, {"q": "What is 7 × 2?", "choices": ["5", "17", "14", "8"], "a": 2}, {"q": "What is 6 × 9?", "choices": ["42", "51", "63", "54"], "a": 3}, {"q": "What is 10 × 7?", "choices": ["70", "61", "73", "82"], "a": 0}, {"q": "What is 9 × 8?", "choices": ["66", "75", "60", "72"], "a": 3}, {"q": "What is 6 × 2?", "choices": ["15", "18", "3", "12"], "a": 3}, {"q": "What is 7 × 5?", "choices": ["26", "35", "38", "23"], "a": 1}, {"q": "What is 8 × 4?", "choices": ["32", "41", "44", "35"], "a": 0}, {"q": "What is 10 × 11?", "choices": ["113", "104", "110", "107"], "a": 2}, {"q": "What is 5 × 8?", "choices": ["40", "31", "43", "49"], "a": 0}, {"q": "What is 2 × 3?", "choices": ["-3", "9", "3", "6"], "a": 3}, {"q": "What is 5 × 12?", "choices": ["69", "60", "72", "66"], "a": 1}, {"q": "What is 11 × 3?", "choices": ["24", "27", "21", "33"], "a": 3}, {"q": "What is 7 × 10?", "choices": ["82", "70", "64", "67"], "a": 1}, {"q": "What is 4 × 9?", "choices": ["39", "36", "24", "42"], "a": 1}, {"q": "What is 11 × 8?", "choices": ["79", "88", "85", "97"], "a": 1}, {"q": "What is 2 × 9?", "choices": ["21", "9", "18", "6"], "a": 2}, {"q": "What is 9 × 11?", "choices": ["111", "99", "93", "102"], "a": 1}, {"q": "What is 11 × 11?", "choices": ["121", "115", "109", "124"], "a": 0}, {"q": "What is 8 × 6?", "choices": ["45", "60", "57", "48"], "a": 3}, {"q": "What is 11 × 12?", "choices": ["129", "141", "120", "132"], "a": 3}, {"q": "What is 6 × 12?", "choices": ["69", "72", "78", "75"], "a": 1}, {"q": "What is 6 × 6?", "choices": ["45", "36", "48", "42"], "a": 1}, {"q": "What is 5 × 4?", "choices": ["32", "20", "17", "29"], "a": 1}, {"q": "What is 8 × 5?", "choices": ["28", "31", "40", "37"], "a": 2}, {"q": "What is 3 × 8?", "choices": ["18", "24", "12", "33"], "a": 1}, {"q": "What is 10 × 12?", "choices": ["120", "114", "108", "132"], "a": 0}, {"q": "What is 10 × 6?", "choices": ["54", "60", "48", "63"], "a": 1}, {"q": "What is 8 × 11?", "choices": ["85", "88", "91", "100"], "a": 1}, {"q": "What is 6 × 2?", "choices": ["15", "12", "0", "21"], "a": 1}, {"q": "What is 10 × 10?", "choices": ["106", "109", "88", "100"], "a": 3}, {"q": "What is 11 × 4?", "choices": ["47", "44", "50", "53"], "a": 1}, {"q": "What is 11 × 8?", "choices": ["85", "82", "88", "79"], "a": 2}, {"q": "What is 5 × 10?", "choices": ["59", "50", "56", "53"], "a": 1}, {"q": "What is 9 × 10?", "choices": ["84", "78", "87", "90"], "a": 3}, {"q": "What is 6 × 5?", "choices": ["33", "21", "30", "39"], "a": 2}, {"q": "What is 7 × 4?", "choices": ["28", "25", "19", "31"], "a": 0}, {"q": "What is 4 × 8?", "choices": ["23", "26", "41", "32"], "a": 3}, {"q": "What is 7 × 10?", "choices": ["64", "79", "70", "82"], "a": 2}, {"q": "What is 7 × 11?", "choices": ["86", "77", "65", "80"], "a": 1}, {"q": "What is 12 × 12?", "choices": ["153", "144", "135", "141"], "a": 1}, {"q": "What is 12 × 7?", "choices": ["84", "96", "81", "90"], "a": 0}, {"q": "What is 6 × 2?", "choices": ["12", "15", "3", "6"], "a": 0}, {"q": "What is 3 × 6?", "choices": ["6", "15", "18", "30"], "a": 2}, {"q": "What is 8 × 9?", "choices": ["66", "75", "72", "69"], "a": 2}, {"q": "What is 4 × 4?", "choices": ["22", "4", "28", "16"], "a": 3}, {"q": "What is 9 × 9?", "choices": ["75", "87", "81", "84"], "a": 2}, {"q": "What is 3 × 3?", "choices": ["15", "9", "-3", "3"], "a": 1}, {"q": "What is 7 × 12?", "choices": ["84", "93", "78", "87"], "a": 0}, {"q": "What is 12 × 4?", "choices": ["39", "48", "57", "42"], "a": 1}, {"q": "What is 3 × 2?", "choices": ["18", "-3", "3", "6"], "a": 3}, {"q": "What is 4 × 6?", "choices": ["24", "12", "27", "15"], "a": 0}, {"q": "What is 11 × 12?", "choices": ["138", "126", "132", "129"], "a": 2}, {"q": "What is 5 × 3?", "choices": ["15", "21", "9", "27"], "a": 0}, {"q": "What is 3 × 7?", "choices": ["24", "21", "30", "27"], "a": 1}, {"q": "What is 4 × 11?", "choices": ["41", "50", "35", "44"], "a": 3}, {"q": "What is 12 × 4?", "choices": ["36", "42", "48", "45"], "a": 2}, {"q": "What is 8 × 7?", "choices": ["44", "56", "68", "59"], "a": 1}, {"q": "What is 6 × 5?", "choices": ["21", "42", "39", "30"], "a": 3}, {"q": "What is 12 × 9?", "choices": ["114", "111", "108", "96"], "a": 2}, {"q": "What is 3 × 11?", "choices": ["45", "21", "24", "33"], "a": 3}, {"q": "What is 10 × 8?", "choices": ["68", "71", "86", "80"], "a": 3}, {"q": "What is 4 × 9?", "choices": ["42", "24", "36", "48"], "a": 2}, {"q": "What is 12 × 2?", "choices": ["24", "12", "18", "30"], "a": 0}, {"q": "What is 9 × 11?", "choices": ["111", "99", "90", "105"], "a": 1}, {"q": "What is 5 × 11?", "choices": ["58", "46", "64", "55"], "a": 3}, {"q": "What is 6 × 11?", "choices": ["66", "72", "78", "57"], "a": 0}, {"q": "What is 11 × 3?", "choices": ["24", "33", "42", "45"], "a": 1}, {"q": "What is 6 × 3?", "choices": ["15", "30", "18", "6"], "a": 2}, {"q": "What is 6 × 3?", "choices": ["24", "30", "18", "27"], "a": 2}, {"q": "What is 7 × 10?", "choices": ["82", "70", "73", "79"], "a": 1}, {"q": "What is 8 × 3?", "choices": ["15", "33", "18", "24"], "a": 3}, {"q": "What is 3 × 9?", "choices": ["39", "27", "33", "30"], "a": 1}, {"q": "What is 4 × 12?", "choices": ["60", "45", "48", "42"], "a": 2}, {"q": "What is 7 × 8?", "choices": ["47", "62", "56", "44"], "a": 2}, {"q": "What is 4 × 9?", "choices": ["48", "36", "27", "30"], "a": 1}, {"q": "What is 11 × 3?", "choices": ["33", "42", "36", "27"], "a": 0}, {"q": "What is 2 × 12?", "choices": ["12", "18", "24", "30"], "a": 2}, {"q": "What is 11 × 7?", "choices": ["65", "86", "77", "80"], "a": 2}, {"q": "What is 8 × 9?", "choices": ["66", "72", "69", "63"], "a": 1}, {"q": "What is 11 × 6?", "choices": ["57", "69", "66", "54"], "a": 2}, {"q": "What is 6 × 4?", "choices": ["15", "30", "24", "21"], "a": 2}, {"q": "What is 3 × 2?", "choices": ["15", "-3", "6", "12"], "a": 2}, {"q": "What is 12 × 3?", "choices": ["45", "36", "33", "27"], "a": 1}, {"q": "What is 12 × 8?", "choices": ["90", "105", "108", "96"], "a": 3}, {"q": "What is 6 × 11?", "choices": ["63", "66", "78", "57"], "a": 1}, {"q": "What is 7 × 12?", "choices": ["72", "87", "96", "84"], "a": 3}, {"q": "What is 3 × 7?", "choices": ["21", "15", "27", "12"], "a": 0}, {"q": "What is 8 × 3?", "choices": ["18", "24", "21", "15"], "a": 1}, {"q": "What is 4 × 7?", "choices": ["28", "16", "40", "25"], "a": 0}, {"q": "What is 9 × 4?", "choices": ["33", "36", "27", "30"], "a": 1}, {"q": "What is 3 × 2?", "choices": ["6", "0", "-3", "18"], "a": 0}, {"q": "What is 5 × 12?", "choices": ["69", "48", "60", "66"], "a": 2}, {"q": "What is 10 × 4?", "choices": ["31", "40", "52", "37"], "a": 1}, {"q": "What is 4 × 6?", "choices": ["33", "24", "36", "27"], "a": 1}, {"q": "What is 4 × 2?", "choices": ["11", "14", "5", "8"], "a": 3}, {"q": "What is 12 × 8?", "choices": ["96", "87", "99", "108"], "a": 0}, {"q": "What is 8 × 12?", "choices": ["96", "99", "102", "90"], "a": 0}, {"q": "What is 8 × 3?", "choices": ["36", "21", "18", "24"], "a": 3}, {"q": "What is 2 × 9?", "choices": ["30", "27", "18", "15"], "a": 2}, {"q": "What is 6 × 3?", "choices": ["9", "18", "24", "12"], "a": 1}, {"q": "What is 12 × 6?", "choices": ["72", "78", "75", "69"], "a": 0}, {"q": "What is 9 × 9?", "choices": ["72", "81", "75", "90"], "a": 1}, {"q": "What is 8 × 8?", "choices": ["64", "76", "58", "67"], "a": 0}, {"q": "What is 10 × 3?", "choices": ["30", "42", "36", "18"], "a": 0}, {"q": "What is 9 × 12?", "choices": ["102", "108", "120", "105"], "a": 1}, {"q": "What is 10 × 4?", "choices": ["40", "43", "37", "46"], "a": 0}, {"q": "What is 8 × 11?", "choices": ["88", "94", "100", "91"], "a": 0}, {"q": "What is 4 × 5?", "choices": ["32", "23", "20", "8"], "a": 2}, {"q": "What is 4 × 11?", "choices": ["56", "44", "50", "35"], "a": 1}, {"q": "What is 12 × 4?", "choices": ["48", "42", "36", "51"], "a": 0}, {"q": "What is 11 × 3?", "choices": ["42", "33", "45", "21"], "a": 1}, {"q": "What is 5 × 10?", "choices": ["59", "47", "41", "50"], "a": 3}, {"q": "What is 12 × 10?", "choices": ["117", "126", "111", "120"], "a": 3}, {"q": "What is 6 × 3?", "choices": ["18", "9", "24", "15"], "a": 0}, {"q": "What is 7 × 6?", "choices": ["36", "42", "48", "30"], "a": 1}, {"q": "What is 10 × 7?", "choices": ["70", "79", "58", "73"], "a": 0}, {"q": "What is 3 × 7?", "choices": ["15", "27", "21", "18"], "a": 2}, {"q": "What is 7 × 2?", "choices": ["20", "2", "26", "14"], "a": 3}, {"q": "What is 4 × 4?", "choices": ["25", "16", "4", "10"], "a": 1}, {"q": "What is 8 × 4?", "choices": ["26", "29", "38", "32"], "a": 3}, {"q": "What is 12 × 5?", "choices": ["54", "63", "57", "60"], "a": 3}, {"q": "What is 6 × 3?", "choices": ["12", "24", "18", "15"], "a": 2}, {"q": "What is 5 × 6?", "choices": ["18", "36", "30", "33"], "a": 2}, {"q": "What is 10 × 11?", "choices": ["104", "116", "110", "119"], "a": 2}, {"q": "What is 10 × 5?", "choices": ["47", "59", "41", "50"], "a": 3}, {"q": "What is 8 × 9?", "choices": ["84", "72", "60", "63"], "a": 1}, {"q": "What is 9 × 11?", "choices": ["105", "96", "102", "99"], "a": 3}, {"q": "What is 4 × 7?", "choices": ["40", "31", "28", "34"], "a": 2}, {"q": "What is 4 × 2?", "choices": ["5", "20", "14", "8"], "a": 3}, {"q": "What is 9 × 5?", "choices": ["51", "42", "45", "33"], "a": 2}, {"q": "What is 8 × 12?", "choices": ["93", "84", "96", "99"], "a": 2}, {"q": "What is 4 × 7?", "choices": ["28", "31", "40", "34"], "a": 0}, {"q": "What is 3 × 10?", "choices": ["30", "33", "36", "42"], "a": 0}, {"q": "What is 12 × 12?", "choices": ["141", "144", "135", "147"], "a": 1}, {"q": "What is 9 × 3?", "choices": ["27", "33", "21", "24"], "a": 0}, {"q": "What is 6 × 2?", "choices": ["18", "12", "9", "0"], "a": 1}, {"q": "What is 2 × 6?", "choices": ["18", "9", "12", "15"], "a": 2}, {"q": "What is 2 × 8?", "choices": ["16", "13", "10", "4"], "a": 0}, {"q": "What is 3 × 12?", "choices": ["33", "36", "24", "27"], "a": 1}, {"q": "What is 12 × 12?", "choices": ["135", "144", "150", "156"], "a": 1}, {"q": "What is 2 × 7?", "choices": ["14", "20", "26", "11"], "a": 0}, {"q": "What is 8 × 7?", "choices": ["53", "59", "56", "47"], "a": 2}, {"q": "What is 10 × 8?", "choices": ["86", "80", "71", "92"], "a": 1}, {"q": "What is 3 × 5?", "choices": ["9", "27", "3", "15"], "a": 3}, {"q": "What is 3 × 5?", "choices": ["12", "6", "15", "3"], "a": 2}, {"q": "What is 7 × 2?", "choices": ["8", "14", "23", "20"], "a": 1}, {"q": "What is 11 × 4?", "choices": ["32", "44", "47", "53"], "a": 1}, {"q": "What is 6 × 9?", "choices": ["45", "66", "63", "54"], "a": 3}, {"q": "What is 9 × 3?", "choices": ["36", "27", "24", "18"], "a": 1}, {"q": "What is 4 × 7?", "choices": ["16", "34", "22", "28"], "a": 3}, {"q": "What is 12 × 2?", "choices": ["21", "27", "24", "30"], "a": 2}, {"q": "What is 11 × 5?", "choices": ["67", "43", "61", "55"], "a": 3}, {"q": "What is 5 × 10?", "choices": ["41", "50", "47", "44"], "a": 1}, {"q": "What is 8 × 8?", "choices": ["52", "64", "76", "58"], "a": 1}, {"q": "What is 4 × 7?", "choices": ["28", "37", "22", "40"], "a": 0}, {"q": "What is 6 × 3?", "choices": ["30", "21", "15", "18"], "a": 3}, {"q": "What is 8 × 6?", "choices": ["48", "60", "45", "42"], "a": 0}, {"q": "What is 3 × 9?", "choices": ["39", "15", "18", "27"], "a": 3}, {"q": "What is 11 × 3?", "choices": ["45", "24", "42", "33"], "a": 3}, {"q": "What is 10 × 12?", "choices": ["123", "120", "108", "114"], "a": 1}, {"q": "What is 10 × 12?", "choices": ["120", "111", "114", "117"], "a": 0}, {"q": "What is 10 × 10?", "choices": ["100", "94", "112", "88"], "a": 0}, {"q": "What is 5 × 4?", "choices": ["26", "20", "17", "8"], "a": 1}, {"q": "What is 9 × 9?", "choices": ["84", "69", "90", "81"], "a": 3}, {"q": "What is 4 × 11?", "choices": ["44", "35", "32", "41"], "a": 0}, {"q": "What is 7 × 6?", "choices": ["33", "36", "42", "30"], "a": 2}, {"q": "What is 2 × 6?", "choices": ["21", "0", "9", "12"], "a": 3}, {"q": "What is 3 × 3?", "choices": ["12", "9", "0", "6"], "a": 1}, {"q": "What is 3 × 4?", "choices": ["9", "0", "12", "24"], "a": 2}, {"q": "What is 2 × 9?", "choices": ["6", "18", "15", "21"], "a": 1}, {"q": "What is 2 × 8?", "choices": ["16", "19", "10", "7"], "a": 0}, {"q": "What is 12 × 8?", "choices": ["84", "108", "96", "105"], "a": 2}, {"q": "What is 7 × 12?", "choices": ["84", "87", "96", "93"], "a": 0}, {"q": "What is 10 × 3?", "choices": ["33", "30", "24", "27"], "a": 1}, {"q": "What is 9 × 9?", "choices": ["90", "78", "81", "72"], "a": 2}, {"q": "What is 12 × 9?", "choices": ["99", "108", "117", "105"], "a": 1}, {"q": "What is 2 × 7?", "choices": ["14", "26", "2", "17"], "a": 0}, {"q": "What is 3 × 8?", "choices": ["12", "15", "21", "24"], "a": 3}, {"q": "What is 2 × 8?", "choices": ["16", "13", "25", "4"], "a": 0}, {"q": "What is 7 × 6?", "choices": ["30", "51", "42", "33"], "a": 2}, {"q": "What is 5 × 9?", "choices": ["57", "48", "45", "54"], "a": 2}, {"q": "What is 3 × 3?", "choices": ["0", "3", "9", "21"], "a": 2}, {"q": "What is 10 × 9?", "choices": ["78", "93", "99", "90"], "a": 3}, {"q": "What is 10 × 10?", "choices": ["103", "94", "91", "100"], "a": 3}, {"q": "What is 12 × 11?", "choices": ["132", "138", "129", "144"], "a": 0}, {"q": "What is 2 × 5?", "choices": ["13", "-2", "10", "7"], "a": 2}, {"q": "What is 2 × 3?", "choices": ["18", "6", "-6", "3"], "a": 1}, {"q": "What is 2 × 10?", "choices": ["26", "17", "20", "8"], "a": 2}, {"q": "What is 9 × 8?", "choices": ["66", "75", "72", "60"], "a": 2}, {"q": "What is 3 × 9?", "choices": ["24", "39", "15", "27"], "a": 3}, {"q": "What is 10 × 9?", "choices": ["93", "78", "90", "102"], "a": 2}, {"q": "What is 9 × 11?", "choices": ["99", "96", "111", "87"], "a": 0}, {"q": "What is 10 × 3?", "choices": ["36", "39", "30", "18"], "a": 2}, {"q": "What is 5 × 2?", "choices": ["10", "19", "1", "7"], "a": 0}, {"q": "What is 9 × 4?", "choices": ["33", "27", "36", "30"], "a": 2}, {"q": "What is 11 × 12?", "choices": ["135", "120", "132", "129"], "a": 2}, {"q": "What is 5 × 7?", "choices": ["32", "35", "26", "38"], "a": 1}, {"q": "What is 10 × 11?", "choices": ["116", "107", "101", "110"], "a": 3}, {"q": "What is 2 × 7?", "choices": ["14", "5", "8", "20"], "a": 0}, {"q": "What is 11 × 7?", "choices": ["77", "86", "71", "65"], "a": 0}, {"q": "What is 11 × 10?", "choices": ["107", "110", "122", "116"], "a": 1}, {"q": "What is 8 × 11?", "choices": ["85", "88", "100", "97"], "a": 1}, {"q": "What is 5 × 3?", "choices": ["15", "6", "27", "12"], "a": 0}, {"q": "What is 8 × 9?", "choices": ["81", "60", "72", "75"], "a": 2}, {"q": "What is 9 × 11?", "choices": ["90", "105", "99", "87"], "a": 2}, {"q": "What is 11 × 10?", "choices": ["113", "110", "119", "107"], "a": 1}, {"q": "What is 11 × 7?", "choices": ["77", "89", "68", "74"], "a": 0}, {"q": "What is 7 × 12?", "choices": ["72", "84", "81", "78"], "a": 1}, {"q": "What is 3 × 3?", "choices": ["9", "18", "6", "21"], "a": 0}, {"q": "What is 7 × 11?", "choices": ["77", "71", "65", "80"], "a": 0}, {"q": "What is 7 × 6?", "choices": ["42", "39", "30", "36"], "a": 0}, {"q": "What is 12 × 12?", "choices": ["144", "156", "135", "141"], "a": 0}, {"q": "What is 10 × 8?", "choices": ["80", "71", "89", "92"], "a": 0}, {"q": "What is 9 × 11?", "choices": ["108", "105", "102", "99"], "a": 3}, {"q": "What is 12 × 8?", "choices": ["90", "84", "108", "96"], "a": 3}, {"q": "What is 10 × 12?", "choices": ["108", "120", "129", "132"], "a": 1}, {"q": "What is 4 × 9?", "choices": ["48", "36", "45", "27"], "a": 1}, {"q": "What is 3 × 8?", "choices": ["12", "15", "24", "33"], "a": 2}, {"q": "What is 10 × 3?", "choices": ["39", "27", "30", "18"], "a": 2}, {"q": "What is 6 × 11?", "choices": ["60", "72", "66", "63"], "a": 2}, {"q": "What is 3 × 2?", "choices": ["12", "9", "6", "15"], "a": 2}, {"q": "What is 2 × 2?", "choices": ["4", "1", "16", "-2"], "a": 0}, {"q": "What is 2 × 4?", "choices": ["-1", "17", "8", "5"], "a": 2}];
const KIDS_TRIVIA = [{"q": "How many legs does a spider have?", "choices": ["8", "6", "10", "12"], "a": 0}, {"q": "What colour is the sky on a clear day?", "choices": ["Blue", "Green", "Red", "Purple"], "a": 0}, {"q": "Which animal says 'moo'?", "choices": ["Cow", "Sheep", "Dog", "Cat"], "a": 0}, {"q": "How many days are in a week?", "choices": ["7", "5", "10", "12"], "a": 0}, {"q": "Which planet do we live on?", "choices": ["Earth", "Mars", "Jupiter", "Venus"], "a": 0}, {"q": "What do bees make?", "choices": ["Honey", "Milk", "Cheese", "Jam"], "a": 0}, {"q": "Which is a fruit?", "choices": ["Apple", "Carrot", "Potato", "Onion"], "a": 0}, {"q": "How many letters are in the English alphabet?", "choices": ["26", "24", "30", "20"], "a": 0}, {"q": "What colour are most UK post boxes?", "choices": ["Red", "Blue", "Yellow", "Green"], "a": 0}, {"q": "Which is bigger?", "choices": ["Elephant", "Mouse", "Ant", "Flea"], "a": 0}, {"q": "What is 5 + 5?", "choices": ["10", "11", "9", "12"], "a": 0}, {"q": "Which shape has 3 sides?", "choices": ["Triangle", "Square", "Circle", "Rectangle"], "a": 0}, {"q": "What do you call a baby cat?", "choices": ["Kitten", "Puppy", "Calf", "Foal"], "a": 0}, {"q": "Which is a day of the weekend?", "choices": ["Saturday", "Tuesday", "Wednesday", "Thursday"], "a": 0}, {"q": "What do you use to write on a blackboard?", "choices": ["Chalk", "Soap", "Sand", "Glue"], "a": 0}, {"q": "What is 10 + 9?", "choices": ["22", "19", "18", "20"], "a": 1}, {"q": "What is 2 + 8?", "choices": ["10", "9", "11", "13"], "a": 0}, {"q": "What is 7 + 6?", "choices": ["13", "15", "12", "16"], "a": 0}, {"q": "What is 10 + 1?", "choices": ["13", "11", "9", "14"], "a": 1}, {"q": "What is 10 + 4?", "choices": ["16", "14", "17", "13"], "a": 1}, {"q": "What is 10 + 1?", "choices": ["13", "11", "10", "12"], "a": 1}, {"q": "What is 7 + 7?", "choices": ["14", "15", "16", "13"], "a": 0}, {"q": "What is 10 + 2?", "choices": ["12", "13", "14", "11"], "a": 0}, {"q": "What is 1 + 5?", "choices": ["9", "6", "8", "5"], "a": 1}, {"q": "What is 5 + 2?", "choices": ["7", "10", "9", "8"], "a": 0}, {"q": "What is 6 + 1?", "choices": ["7", "10", "9", "6"], "a": 0}, {"q": "What is 4 + 4?", "choices": ["7", "9", "8", "10"], "a": 2}, {"q": "What is 6 + 5?", "choices": ["14", "12", "10", "11"], "a": 3}, {"q": "What is 10 + 3?", "choices": ["16", "11", "13", "12"], "a": 2}, {"q": "What is 5 + 3?", "choices": ["11", "8", "6", "10"], "a": 1}, {"q": "What is 5 + 1?", "choices": ["7", "4", "6", "5"], "a": 2}, {"q": "What is 5 + 1?", "choices": ["8", "6", "5", "9"], "a": 1}, {"q": "What is 1 + 9?", "choices": ["10", "11", "8", "12"], "a": 0}, {"q": "What is 10 + 3?", "choices": ["14", "11", "13", "15"], "a": 2}, {"q": "What is 7 + 1?", "choices": ["7", "9", "8", "6"], "a": 2}, {"q": "What is 10 + 1?", "choices": ["12", "14", "10", "11"], "a": 3}, {"q": "What is 1 + 8?", "choices": ["11", "9", "8", "7"], "a": 1}, {"q": "What is 4 + 1?", "choices": ["3", "4", "8", "5"], "a": 3}, {"q": "What is 10 + 6?", "choices": ["16", "17", "19", "15"], "a": 0}, {"q": "What is 6 + 10?", "choices": ["16", "15", "14", "18"], "a": 0}, {"q": "What is 1 + 2?", "choices": ["5", "6", "3", "1"], "a": 2}, {"q": "What is 4 + 2?", "choices": ["8", "5", "9", "6"], "a": 3}, {"q": "What is 2 + 8?", "choices": ["8", "10", "13", "12"], "a": 1}, {"q": "What is 10 + 8?", "choices": ["16", "17", "20", "18"], "a": 3}, {"q": "What is 1 + 2?", "choices": ["4", "3", "1", "2"], "a": 1}, {"q": "What is 4 + 5?", "choices": ["7", "10", "9", "8"], "a": 2}, {"q": "What is 6 + 7?", "choices": ["13", "15", "16", "11"], "a": 0}, {"q": "What is 2 + 9?", "choices": ["11", "10", "13", "12"], "a": 0}, {"q": "What is 7 + 7?", "choices": ["12", "16", "15", "14"], "a": 3}, {"q": "What is 8 + 6?", "choices": ["16", "13", "14", "17"], "a": 2}, {"q": "What is 4 + 5?", "choices": ["11", "10", "9", "7"], "a": 2}, {"q": "What is 4 + 6?", "choices": ["13", "9", "10", "12"], "a": 2}, {"q": "What is 3 + 8?", "choices": ["13", "12", "9", "11"], "a": 3}, {"q": "What is 7 + 3?", "choices": ["13", "12", "10", "9"], "a": 2}, {"q": "What is 4 + 8?", "choices": ["12", "15", "14", "11"], "a": 0}, {"q": "What is 9 + 4?", "choices": ["12", "14", "11", "13"], "a": 3}, {"q": "What is 2 + 4?", "choices": ["6", "8", "9", "5"], "a": 0}, {"q": "What is 3 + 10?", "choices": ["13", "12", "15", "14"], "a": 0}, {"q": "What is 1 + 4?", "choices": ["3", "7", "6", "5"], "a": 3}, {"q": "What is 4 + 2?", "choices": ["5", "6", "7", "8"], "a": 1}, {"q": "What is 2 + 10?", "choices": ["15", "10", "11", "12"], "a": 3}, {"q": "What is 10 + 4?", "choices": ["14", "16", "15", "17"], "a": 0}, {"q": "What is 9 + 4?", "choices": ["15", "16", "13", "11"], "a": 2}, {"q": "What is 1 + 7?", "choices": ["10", "11", "8", "7"], "a": 2}, {"q": "What is 8 + 3?", "choices": ["10", "12", "14", "11"], "a": 3}, {"q": "What is 7 + 4?", "choices": ["13", "11", "14", "10"], "a": 1}, {"q": "What is 8 + 5?", "choices": ["15", "12", "14", "13"], "a": 3}, {"q": "What is 3 + 3?", "choices": ["4", "6", "9", "5"], "a": 1}, {"q": "What is 7 + 9?", "choices": ["17", "18", "14", "16"], "a": 3}, {"q": "What is 8 + 5?", "choices": ["13", "15", "16", "14"], "a": 0}, {"q": "What is 4 + 5?", "choices": ["9", "10", "8", "11"], "a": 0}, {"q": "What is 7 + 4?", "choices": ["14", "10", "11", "13"], "a": 2}, {"q": "What is 2 + 7?", "choices": ["10", "8", "7", "9"], "a": 3}, {"q": "What is 10 + 1?", "choices": ["14", "11", "9", "13"], "a": 1}, {"q": "What is 6 + 3?", "choices": ["9", "11", "7", "8"], "a": 0}, {"q": "What is 8 + 8?", "choices": ["18", "16", "17", "19"], "a": 1}, {"q": "What is 9 + 8?", "choices": ["16", "17", "19", "18"], "a": 1}, {"q": "What is 2 + 1?", "choices": ["3", "4", "1", "6"], "a": 0}, {"q": "What is 5 + 2?", "choices": ["7", "6", "5", "9"], "a": 0}, {"q": "What is 4 + 5?", "choices": ["12", "8", "9", "10"], "a": 2}];
const SARCASM = ["Wow. A functioning brain cell. In THIS economy?", "Correct. Someone call Oxford \u2014 you\u2019ve arrived.", "Absolutely disgusting levels of competence.", "Look at you\u2026 using knowledge like a weapon.", "Correct. The bar was on the floor, but you still cleared it.", "Correct. Your GCSEs have finally paid off.", "That\u2019s correct. Enjoy this brief moment of power.", "Correct. You\u2019re legally allowed to be smug for 5 seconds.", "Correct. The sock gods are\u2026 mildly impressed.", "Right answer. You may now commit theft with confidence.", "Correct. Intelligence detected. Cancel Christmas.", "Correct. That was almost suspiciously competent.", "Correct. Congrats \u2014 you\u2019ve unlocked CHAOS.", "Correct. Your victim should be very, very afraid.", "Correct. Now go ruin someone\u2019s evening."];

const STATE_KEY = "sod_state_full_v13g";

let state = loadState();
initScores();

// Elements
const splash = document.getElementById("splash");
const wheelScreen = document.getElementById("wheelScreen");
const turnScreen = document.getElementById("turnScreen");

// Splash: tap to start (always go to wheel)
  showScreen("splash");
});


const canvas = document.getElementById("wheelCanvas");
const ctx = canvas.getContext("2d");

const spinBtn = document.getElementById("spinBtn");
const toTurnsBtn = document.getElementById("toTurnsBtn");
const wheelStatus = document.getElementById("wheelStatus");
const wheelHint = document.getElementById("wheelHint");

const pickTurnBtn = document.getElementById("pickTurnBtn");
const resetTurnsBtn = document.getElementById("resetTurnsBtn");
const turnInfo = document.getElementById("turnInfo");
const turnRemaining = document.getElementById("turnRemaining");

const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlayTitle");
const overlaySub = document.getElementById("overlaySub");
const overlayText = document.getElementById("overlayText");
const rollBtn = document.getElementById("rollBtn");
const endTurnBtn = document.getElementById("endTurnBtn");

const triviaBox = document.getElementById("triviaBox");
const triviaQ = document.getElementById("triviaQ");
const triviaTimer = document.getElementById("triviaTimer");
const triviaChoices = document.getElementById("triviaChoices");

const postTrivia = document.getElementById("postTrivia");
const postTriviaMsg = document.getElementById("postTriviaMsg");
const postTriviaContinue = document.getElementById("postTriviaContinue");

const drawer = document.getElementById("drawer");
const cogBtn = document.getElementById("cogBtn");
const playerInput = document.getElementById("playerInput");
const addPlayerBtn = document.getElementById("addPlayerBtn");
const playerTags = document.getElementById("playerTags");
const resetGameBtn = document.getElementById("resetGameBtn");

// Wheel animation state
let wheelAngle = 0;
let isSpinning = false;
let highlightIndex = -1;
let lastTickIndex = -1;

// Timers
let typeTimer = null;
let triviaInterval = null;

// ---------- State ----------
function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(STATE_KEY) || "null");
    if (s && Array.isArray(s.players) && s.players.length) return normalize(s);
  } catch (e) {}
  return normalize({
    players: [...DEFAULT_PLAYERS],
    wheelPool: [...DEFAULT_PLAYERS],
    stage: "wheel",          // wheel | turns
    turnPool: [],
    currentPlayer: null,
    lastDice: null,
    stealUnlocked: false,
    pools: {
      sock: [],
      contender: [],
      turn: [],
      sarcasm: []
    }
  });
}

function normalize(s) {
  s.players = Array.isArray(s.players) && s.players.length ? s.players : [...DEFAULT_PLAYERS];
  s.wheelPool = Array.isArray(s.wheelPool) ? s.wheelPool : [...s.players];
  s.stage = (s.stage === "wheel" || s.stage === "turns") ? s.stage : "wheel";
  s.turnPool = Array.isArray(s.turnPool) ? s.turnPool : [];
  s.currentPlayer = s.currentPlayer || null;
  s.lastDice = s.lastDice || null;
  s.stealUnlocked = !!s.stealUnlocked;
  if (!s.pools) s.pools = { sock: [], contender: [], turn: [], sarcasm: [] };
  return s;
}

// ---------- Utilities ----------
function showScreen(which) {
  // Class-based (existing)
  splash.classList.toggle("active", which === "splash");
  wheelScreen.classList.toggle("active", which === "wheel");
  turnScreen.classList.toggle("active", which === "turns");

  // Style-based (bulletproof): guarantees visibility even if CSS classes differ
  splash.style.display = (which === "splash") ? "flex" : "none";
  wheelScreen.style.display = (which === "wheel") ? "flex" : "none";
  turnScreen.style.display = (which === "turns") ? "flex" : "none";
}

  // Expose a global start function for the splash screen (inline onclick + fallback)
  window.__SOD_START = function(){
    try{
      showScreen("wheel");
    }catch(e){}
  };



function dismissSplash(){
  // If splash is visible by any means, kill it and show the wheel.
  const splashVisible = splash && (getComputedStyle(splash).display !== "none");
  if(splashVisible){
    showScreen("wheel");
  }
}

// Super-robust: catch taps even if something weird overlays the splash
document.addEventListener("pointerdown", (e)=>{ dismissSplash(); }, {capture:true});
document.addEventListener("touchstart", (e)=>{ dismissSplash(); }, {capture:true, passive:true});
document.addEventListener("click", (e)=>{ dismissSplash(); }, {capture:true});



function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function nextUnique(poolKey, source) {
  if (!state.pools[poolKey] || state.pools[poolKey].length === 0) {
    state.pools[poolKey] = shuffle(source.map((_, i) => i));
  }
  const idx = state.pools[poolKey].pop();
  saveState();
  return source[idx];
}

function playSound(name) {
  try {
    const a = new Audio("sounds/" + name + ".wav");
    a.volume = 0.9;
    a.play().catch(() => {});
  } catch (e) {}
}

// Slower typewriter with random pauses
function typeText(el, text) {
  if (typeTimer) clearTimeout(typeTimer);
  el.innerHTML = "";
  const cursor = document.createElement("span");
  cursor.className = "cursor";
  let i = 0;

  function step() {
    el.textContent = text.slice(0, i + 1);
    el.appendChild(cursor);
    i++;
    if (i < text.length) {
      let delay = 180; // snappier typewriter (~5-6 chars/sec)
      if (Math.random() < 0.10) delay += 350 + Math.random() * 650;
      typeTimer = setTimeout(step, delay);
    }
  }
  step();
}

// ---------- Wheel Drawing ----------
function drawWheel() {
  const names = state.wheelPool;
  const n = Math.max(names.length, 1);
  const w = canvas.width, h = canvas.height;
  const cx = w / 2, cy = h / 2;
  const r = Math.min(cx, cy) - 10;

  ctx.clearRect(0, 0, w, h);

  // outer ring
  ctx.beginPath();
  ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,.10)";
  ctx.lineWidth = 18;
  ctx.stroke();

  const step = (Math.PI * 2) / n;

  // pointer angle is at top (-90deg)
  const pointerAngle = -Math.PI / 2;
  let rel = (pointerAngle - wheelAngle) % (Math.PI * 2);
  if (rel < 0) rel += Math.PI * 2;
  highlightIndex = Math.floor(rel / step);

  for (let i = 0; i < n; i++) {
    const a0 = wheelAngle + i * step;
    const a1 = a0 + step;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a0, a1);
    ctx.closePath();

    const base = (i % 2 === 0) ? "#15151b" : "#101016";
    ctx.fillStyle = (i === highlightIndex) ? "#2a2a33" : base;
    ctx.fill();

    ctx.strokeStyle = (i === highlightIndex) ? "rgba(255,77,77,.75)" : "rgba(255,255,255,.10)";
    ctx.lineWidth = (i === highlightIndex) ? 5 : 2;
    ctx.stroke();

    // label
    const mid = (a0 + a1) / 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(mid);
    ctx.textAlign = "right";
    ctx.fillStyle = (i === highlightIndex) ? "rgba(255,255,255,.98)" : "rgba(255,255,255,.86)";
    ctx.font = (i === highlightIndex) ? "900 36px system-ui" : "800 32px system-ui";
    ctx.fillText(names[i] || "", r - 18, 12);
    ctx.restore();
  }
}

// ---------- Overlay ----------
function showOverlay(title, sub, text, mode) {
  overlay.classList.add("show");
  overlayTitle.textContent = title;
  overlaySub.textContent = sub;

  // reset sections
  postTrivia.classList.remove("show");
  triviaBox.classList.remove("show");
  triviaChoices.innerHTML = "";
  clearInterval(triviaInterval);
  triviaInterval = null;

  endTurnBtn.classList.remove("pulse-endturn");
  endTurnBtn.style.display = "block";

  rollBtn.style.display = (mode === "turn") ? "block" : "none";

  typeText(overlayText, text);
}

function hideOverlay() {
  overlay.classList.remove("show");
}

// ---------- Wheel Spin ----------
function spinWheel() {
  if (isSpinning) return;
  if (state.stage !== "wheel") return;
  const names = state.wheelPool;
  if (!names.length) {
    wheelStatus.textContent = "Wheel empty. Hit Next Stage.";
    return;
  }
  isSpinning = true;
  spinBtn.disabled = true;
  wheelStatus.textContent = "Spinning…";

  const n = names.length;
  const step = (Math.PI * 2) / n;
  const winnerIndex = Math.floor(Math.random() * n);

  const pointerAngle = -Math.PI / 2;
  const desired = pointerAngle - (winnerIndex + 0.5) * step;

  // Always high energy: 8–11 full rotations
  const fullRotations = 8 + Math.floor(Math.random() * 4);
  const start = wheelAngle;
  const target = desired + fullRotations * Math.PI * 2 + (Math.random() * step * 0.2);

  const duration = 2800;
  const startTime = performance.now();
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

  function frame(now) {
    const t = Math.min(1, (now - startTime) / duration);
    const e = easeOutCubic(t);
    wheelAngle = start + (target - start) * e;
    drawWheel();

    // tick sound on segment changes
    if (highlightIndex !== lastTickIndex) {
      lastTickIndex = highlightIndex;
      playSound("wheel-click");
    }

    if (t < 1) requestAnimationFrame(frame);
    else {
      isSpinning = false;
      spinBtn.disabled = false;

      const winner = names[winnerIndex];
      state.wheelPool = names.filter((_, i) => i !== winnerIndex);
      saveState();

      const phrase = nextUnique("sock", SOCK_PHRASES);
      showOverlay("Sock Selection", "Keep them paired. Poker face ON.", winner + ": " + phrase, "sock");

      if (!state.wheelPool.length) {
        wheelStatus.textContent = "Wheel complete ✅";
        wheelHint.textContent = "Wheel empty → Next Stage unlocks.";
      } else {
        wheelStatus.textContent = "Selected: " + winner;
      }
      drawWheel();
    }
  }
  requestAnimationFrame(frame);
}

// ---------- Turn Picker ----------
function ensureTurnPool() {
  if (!state.turnPool || state.turnPool.length === 0) {
    state.turnPool = shuffle([...state.players]);
    saveState();
  }
}

function renderTurnRemaining() {
  turnRemaining.innerHTML = "";
  state.turnPool.forEach(n => {
    const d = document.createElement("div");
    d.className = "tagP";
    d.textContent = n;
    turnRemaining.appendChild(d);
  });
  turnInfo.textContent = nextUnique("contender", NEXT_CONTENDER);
}


function pickContender() {
  ensureTurnPool();
  if (!state.turnPool.length) {
    turnInfo.textContent = "Nobody left. Time to reveal and argue.";
    // Show final scoreboard overlay
    overlayTitle.textContent = "GAME OVER";
    overlaySub.textContent = "Reveal your socks. Explain yourself.";
    overlayText.innerHTML = renderScoreTable();
    rollBtn.style.display = "none";
    endTurnBtn.textContent = "Tap to Restart Turns";
    showOverlay();
    endTurnBtn.classList.add("pulse-endturn");
    // Restart turns on tap
    endTurnBtn.onclick = () => {
      endTurnBtn.onclick = null;
      state.turnPool = [];
      state.currentPlayer = null;
      state.lastDice = null;
      state.pendingRoll = null;
      saveState();
      hideOverlay();
      renderTurnRemaining();
    };
    return;
  }

  // Whizz through names like a roulette, then land on the chosen one.
  pickTurnBtn.disabled = true;
  resetTurnsBtn.disabled = true;

  const candidates = [...state.turnPool];
  const finalIdx = Math.floor(Math.random() * candidates.length);
  const finalName = candidates[finalIdx];

  let spins = 0;
  const minSpins = 24 + Math.floor(Math.random() * 10); // 24-33 ticks
  const startDelay = 50;
  const endDelay = 160;
  const totalTicks = minSpins;

  function tickDelay(t) {
    // ease-out delay ramp
    const p = Math.min(1, t / (totalTicks - 1));
    return startDelay + (endDelay - startDelay) * (p * p);
  }

  let i = Math.floor(Math.random() * candidates.length);

  function tick() {
    // show current "highlight" name in the UI as it whizzes
    const name = candidates[i % candidates.length];
    turnInfo.textContent = "Selecting… " + name;
    playSound("wheel-click");
    i++;
    spins++;

    if (spins < totalTicks) {
      setTimeout(tick, tickDelay(spins));
      return;
    }

    // land
    state.turnPool = state.turnPool.filter(n => n !== finalName);
    state.currentPlayer = finalName;
    state.lastDice = null;
    state.stealUnlocked = false;
    saveState();

    renderTurnRemaining();

    const phrase = nextUnique("turn", TURN_PHRASES);
    showOverlay("The Dice Decides", "Roll the dice. Obey the outcome.", finalName + ": " + phrase, "turn");

    pickTurnBtn.disabled = false;
    resetTurnsBtn.disabled = false;
  }

  tick();
}


// ---------- Dice + Actions ----------
function rollDice() {
  if (!state.currentPlayer) return;
  if (state.lastDice) return; // no rerolls

  playSound("dice-roll");
  const n = 1 + Math.floor(Math.random() * 6);
  state.lastDice = n;
  saveState();

  const who = state.currentPlayer;

  let outcome = "";
  if (n === 1) outcome = who + ": PEEK (THEIRS) — sneak a peek at ONE other player’s socks. No touching.";
  if (n === 2) outcome = who + ": PEEK (YOURS) — sneak a peek at your OWN socks. One quick look. Poker face back on.";
  if (n === 3) outcome = who + ": STEAL — force a sock exchange with any one player. The dice made you do it.";
  if (n === 4) outcome = who + ": CHAOS CARD — draw a physical Chaos Card and unleash it (this turn only).";
  if (n === 5) outcome = who + ": TRIVIA → STEAL — prove your brain works, then go hunting.";
  if (n === 6) outcome = who + ": SHIELD — you’re protected from ONE steal before your next turn.";

state.pendingRoll = n;
  state.pendingActionText = outcome;
  saveState();

  // Always gate the action behind a trivia question
  rollBtn.style.display = "none";
  typeText(overlayText, outcome + "\n\nTRIVIA GATE: Answer to proceed…");
  startTrivia(who);
  return;

  typeText(overlayText, outcome);

}

// ---------- Trivia (for STEAL) ----------
function startTrivia(who) {
  triviaBox.classList.add("show");

  const q = drawTriviaQuestion(who);

  triviaQ.textContent = q.q;
  triviaChoices.innerHTML = "";

  let remaining = 15;
  triviaTimer.textContent = remaining + "s";
  triviaTimer.classList.remove("danger");

  function lock() {
    Array.from(triviaChoices.querySelectorAll("button")).forEach(b => b.disabled = true);
  }

  function finish(ok, timedOut) {
    lock();
    clearInterval(triviaInterval);
    triviaInterval = null;

    // scoring (wrong = -1, correct = faster = more)
    scoreTrivia(who, !!ok, remaining);
    state.lastTriviaRemaining = remaining;
    state.actionUnlocked = !!ok;
    saveState();

    // sarcasm + slow clap always
    playSound("slow-clap");

    if (ok) {
      postTriviaMsg.textContent = nextUnique("sarcasm", SARCASM);
    } else {
      postTriviaMsg.textContent = timedOut ? "Too slow. The sock gods love a choke." : "Wrong. Sit down and accept it.";
    }
    postTrivia.classList.add("show");
  }

  q.choices.forEach((c, i) => {
    const b = document.createElement("button");
    b.className = "choiceBtn";
    b.type = "button";
    b.textContent = c;
    b.addEventListener("click", () => {
      const ok = (i === q.a);
      if (ok) b.classList.add("correct");
      else b.classList.add("wrong");

      const corr = triviaChoices.querySelectorAll("button")[q.a];
      if (corr) corr.classList.add("correct");

      finish(ok, false);
    });
    triviaChoices.appendChild(b);
  });

  triviaInterval = setInterval(() => {
    remaining -= 1;
    triviaTimer.textContent = remaining + "s";
    if (remaining <= 3) triviaTimer.classList.add("danger");
    if (remaining <= 0) finish(false, true);
  }, 1000);

  // scroll trivia into view inside overlay
  setTimeout(() => {
    triviaBox.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 60);
}

postTriviaContinue.addEventListener("click", () => {
  postTrivia.classList.remove("show");
  triviaBox.classList.remove("show");

  const who = state.currentPlayer;
  const n = state.pendingRoll;

  if (!who || !n) {
    hideOverlay();
    return;
  }

  if (state.actionUnlocked) {
    // award action points now that they’re allowed to proceed
    scoreAction(who, n);

    // Show the actual action instructions
    let msg = state.pendingActionText || (who + ": The Dice Decides.");
    // Clean up the trivia gate line if present
    msg = msg.replace(/\n\nTRIVIA GATE:[\s\S]*$/,"");
    typeText(overlayText, msg + "\n\nProceed. Make it messy. Then END TURN.");
  } else {
    typeText(overlayText, who + ": FAILED THE TRIVIA. Action cancelled. END TURN.");
  }

  endTurnBtn.classList.add("pulse-endturn");
});

// ---------- End Turn ----------
endTurnBtn.addEventListener("click", () => {
  if (state.stage === "wheel") {
    hideOverlay();
    return;
  }
  state.currentPlayer = null;
  state.lastDice = null;
  state.stealUnlocked = false;
  state.pendingRoll = null;
  state.pendingActionText = "";
  state.actionUnlocked = false;
  saveState();
  hideOverlay();
});

rollBtn.addEventListener("click", rollDice);

// ---------- Buttons ----------
spinBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  spinWheel();
});

toTurnsBtn.addEventListener("click", () => {
  if (state.wheelPool.length) {
    wheelStatus.textContent = "Wheel not empty yet 👀";
    return;
  }
  state.stage = "turns";
  saveState();
  showScreen("splash");
  renderTurnRemaining();
});

pickTurnBtn.addEventListener("click", pickContender);

resetTurnsBtn.addEventListener("click", () => {
  state.turnPool = [];
  state.currentPlayer = null;
  state.lastDice = null;
  state.stealUnlocked = false;
  state.pendingRoll = null;
  state.pendingActionText = "";
  state.actionUnlocked = false;
  saveState();
  renderTurnRemaining();
});

// Tap anywhere on splash to start
document.addEventListener("click", () => {
  if (splash.classList.contains("active")) {
    showScreen("wheel");
    drawWheel();
  }
});

// ---------- Config Drawer ----------
function renderPlayers() {
  playerTags.innerHTML = "";
  state.players.forEach(p => {
    const t = document.createElement("div");
    t.className = "tagP";
    t.textContent = p;
    t.addEventListener("click", () => {
      state.players = state.players.filter(x => x !== p);
      state.wheelPool = state.wheelPool.filter(x => x !== p);
      state.turnPool = state.turnPool.filter(x => x !== p);
      if (state.currentPlayer === p) state.currentPlayer = null;
      saveState();
      renderPlayers();
      drawWheel();
      renderTurnRemaining();
    });
    playerTags.appendChild(t);
  });
}

addPlayerBtn.addEventListener("click", () => {
  const name = (playerInput.value || "").trim();
  if (!name) return;
  if (!state.players.includes(name)) {
    state.players.push(name);
    if (state.stage === "wheel") state.wheelPool.push(name);
    saveState();
  }
  playerInput.value = "";
  renderPlayers();
  drawWheel();
  renderTurnRemaining();
});

resetGameBtn.addEventListener("click", () => {
  localStorage.removeItem(STATE_KEY);
  state = loadState();
initScores();
  wheelAngle = 0;
  lastTickIndex = -1;
  drawer.classList.remove("show");
  hideOverlay();
  showScreen("splash");
  renderPlayers();
  drawWheel();
  renderTurnRemaining();
});

cogBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  drawer.classList.toggle("show");
  renderPlayers();
});

document.addEventListener("click", (e) => {
  if (!drawer.classList.contains("show")) return;
  if (drawer.contains(e.target) || e.target === cogBtn) return;
  drawer.classList.remove("show");
});

// ---------- Boot ----------
(function boot() {
  // keep splash first always
  showScreen("splash");
  renderPlayers();
  drawWheel();
  if (state.stage === "turns") renderTurnRemaining();
})();

});

// Splash tap/click (belt-and-braces)
try{
  const __sodSplash = document.getElementById('splash');
  if(__sodSplash){
    __sodSplash.addEventListener('pointerdown', ()=>window.__SOD_START && window.__SOD_START());
    __sodSplash.addEventListener('click', ()=>window.__SOD_START && window.__SOD_START());
    __sodSplash.addEventListener('touchstart', ()=>window.__SOD_START && window.__SOD_START(), {passive:true});
  }
}catch(e){}
