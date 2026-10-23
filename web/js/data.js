// All of the app's geography content, shared with the iOS app's GeoData.swift.
export const continents = [
  {
    "id": "northAmerica",
    "name": "North America",
    "emoji": "🦅",
    "lat": 48.0,
    "lon": -100.0,
    "size": "3rd biggest continent",
    "fact": "North America has the world's biggest island, Greenland, which is covered in ice!",
    "color": "#ff9500"
  },
  {
    "id": "southAmerica",
    "name": "South America",
    "emoji": "🦜",
    "lat": -15.0,
    "lon": -60.0,
    "size": "4th biggest continent",
    "fact": "South America has the Amazon, the biggest rainforest on Earth. It is home to millions of kinds of bugs, birds and animals.",
    "color": "#34c759"
  },
  {
    "id": "europe",
    "name": "Europe",
    "emoji": "🏰",
    "lat": 52.0,
    "lon": 15.0,
    "size": "6th biggest continent",
    "fact": "Europe is small but has lots of countries. Many of them are so close you can visit two in one day!",
    "color": "#007aff"
  },
  {
    "id": "africa",
    "name": "Africa",
    "emoji": "🦁",
    "lat": 5.0,
    "lon": 20.0,
    "size": "2nd biggest continent",
    "fact": "Africa has 54 countries, more than any other continent. It also has the Sahara, a giant hot desert.",
    "color": "#e6b800"
  },
  {
    "id": "asia",
    "name": "Asia",
    "emoji": "🐼",
    "lat": 42.0,
    "lon": 92.0,
    "size": "The biggest continent",
    "fact": "Asia is the biggest continent, and more people live there than everywhere else put together. It has Mount Everest, the tallest mountain!",
    "color": "#ff3b30"
  },
  {
    "id": "oceania",
    "name": "Oceania",
    "emoji": "🦘",
    "lat": -24.0,
    "lon": 138.0,
    "size": "The smallest continent",
    "fact": "Oceania is made of Australia and thousands of islands in the Pacific Ocean. Kangaroos and koalas live there.",
    "color": "#30b0c7"
  },
  {
    "id": "antarctica",
    "name": "Antarctica",
    "emoji": "🐧",
    "lat": -80.0,
    "lon": 20.0,
    "size": "5th biggest continent",
    "fact": "Antarctica is the coldest place on Earth. No one lives there all the time, but scientists and lots of penguins do visit!",
    "color": "#32ade6"
  }
];

export const oceans = [
  {
    "id": "pacific",
    "name": "Pacific Ocean",
    "emoji": "🐋",
    "lat": 0.0,
    "lon": -150.0,
    "fact": "The Pacific is the biggest and deepest ocean. All of the land on Earth could fit inside it!"
  },
  {
    "id": "atlantic",
    "name": "Atlantic Ocean",
    "emoji": "🐬",
    "lat": 20.0,
    "lon": -40.0,
    "fact": "The Atlantic is the second biggest ocean. It sits between the Americas, Europe and Africa."
  },
  {
    "id": "indian",
    "name": "Indian Ocean",
    "emoji": "🐢",
    "lat": -20.0,
    "lon": 80.0,
    "fact": "The Indian Ocean is the warmest ocean. Sea turtles love its warm water."
  },
  {
    "id": "southern",
    "name": "Southern Ocean",
    "emoji": "🐧",
    "lat": -62.0,
    "lon": -100.0,
    "fact": "The Southern Ocean goes all the way around Antarctica. It is very cold and windy!"
  },
  {
    "id": "arctic",
    "name": "Arctic Ocean",
    "emoji": "🐻‍❄️",
    "lat": 84.0,
    "lon": 0.0,
    "fact": "The Arctic is the smallest ocean. It is near the North Pole and often frozen, so polar bears can walk on it."
  }
];

export const countries = [
  {
    "id": "US",
    "name": "United States",
    "continent": "northAmerica",
    "capital": "Washington, D.C.",
    "population": "about 335 million",
    "language": "English",
    "greeting": "Hello!",
    "landmark": {
      "name": "Statue of Liberty",
      "emoji": "🗽"
    },
    "animal": {
      "name": "Bald eagle",
      "emoji": "🦅"
    },
    "food": {
      "name": "Hamburger",
      "emoji": "🍔"
    },
    "lat": 39.0,
    "lon": -98.0,
    "fact": "The United States has 50 states. Alaska and Hawaii are far away from the others!"
  },
  {
    "id": "CA",
    "name": "Canada",
    "continent": "northAmerica",
    "capital": "Ottawa",
    "population": "about 40 million",
    "language": "English and French",
    "greeting": "Hello! Bonjour!",
    "landmark": {
      "name": "Niagara Falls",
      "emoji": "💦"
    },
    "animal": {
      "name": "Moose",
      "emoji": "🫎"
    },
    "food": {
      "name": "Maple syrup",
      "emoji": "🍁"
    },
    "lat": 58.0,
    "lon": -100.0,
    "fact": "Canada has more lakes than any other country in the world."
  },
  {
    "id": "MX",
    "name": "Mexico",
    "continent": "northAmerica",
    "capital": "Mexico City",
    "population": "about 130 million",
    "language": "Spanish",
    "greeting": "¡Hola!",
    "landmark": {
      "name": "Chichén Itzá pyramid",
      "emoji": "🏛️"
    },
    "animal": {
      "name": "Jaguar",
      "emoji": "🐆"
    },
    "food": {
      "name": "Tacos",
      "emoji": "🌮"
    },
    "lat": 23.0,
    "lon": -102.0,
    "fact": "Chocolate was first made into a drink in Mexico long, long ago."
  },
  {
    "id": "CU",
    "name": "Cuba",
    "continent": "northAmerica",
    "capital": "Havana",
    "population": "about 11 million",
    "language": "Spanish",
    "greeting": "¡Hola!",
    "landmark": {
      "name": "Old Havana",
      "emoji": "🚗"
    },
    "animal": {
      "name": "Cuban crocodile",
      "emoji": "🐊"
    },
    "food": {
      "name": "Cuban sandwich",
      "emoji": "🥪"
    },
    "lat": 21.5,
    "lon": -79.0,
    "fact": "Cuba is home to the bee hummingbird, the smallest bird in the world."
  },
  {
    "id": "JM",
    "name": "Jamaica",
    "continent": "northAmerica",
    "capital": "Kingston",
    "population": "about 3 million",
    "language": "English",
    "greeting": "Wah gwaan!",
    "landmark": {
      "name": "Dunn's River Falls",
      "emoji": "💦"
    },
    "animal": {
      "name": "Doctor bird",
      "emoji": "🐦"
    },
    "food": {
      "name": "Jerk chicken",
      "emoji": "🍗"
    },
    "lat": 18.1,
    "lon": -77.3,
    "fact": "Jamaica is famous for reggae music and very fast runners."
  },
  {
    "id": "CR",
    "name": "Costa Rica",
    "continent": "northAmerica",
    "capital": "San José",
    "population": "about 5 million",
    "language": "Spanish",
    "greeting": "¡Pura vida!",
    "landmark": {
      "name": "Arenal Volcano",
      "emoji": "🌋"
    },
    "animal": {
      "name": "Sloth",
      "emoji": "🦥"
    },
    "food": {
      "name": "Rice and beans",
      "emoji": "🫘"
    },
    "lat": 9.9,
    "lon": -84.0,
    "fact": "Costa Rica has no army. It looks after its rainforests and animals instead."
  },
  {
    "id": "BR",
    "name": "Brazil",
    "continent": "southAmerica",
    "capital": "Brasília",
    "population": "about 212 million",
    "language": "Portuguese",
    "greeting": "Olá!",
    "landmark": {
      "name": "Amazon rainforest",
      "emoji": "🌳"
    },
    "animal": {
      "name": "Macaw",
      "emoji": "🦜"
    },
    "food": {
      "name": "Açaí bowl",
      "emoji": "🫐"
    },
    "lat": -10.0,
    "lon": -52.0,
    "fact": "Brazil is the biggest country in South America, and most of the Amazon rainforest is there."
  },
  {
    "id": "AR",
    "name": "Argentina",
    "continent": "southAmerica",
    "capital": "Buenos Aires",
    "population": "about 46 million",
    "language": "Spanish",
    "greeting": "¡Hola!",
    "landmark": {
      "name": "Iguazú Falls",
      "emoji": "💦"
    },
    "animal": {
      "name": "Guanaco",
      "emoji": "🦙"
    },
    "food": {
      "name": "Empanadas",
      "emoji": "🥟"
    },
    "lat": -36.0,
    "lon": -64.0,
    "fact": "Some of the biggest dinosaurs ever found lived in Argentina."
  },
  {
    "id": "PE",
    "name": "Peru",
    "continent": "southAmerica",
    "capital": "Lima",
    "population": "about 34 million",
    "language": "Spanish and Quechua",
    "greeting": "¡Hola!",
    "landmark": {
      "name": "Machu Picchu",
      "emoji": "⛰️"
    },
    "animal": {
      "name": "Llama",
      "emoji": "🦙"
    },
    "food": {
      "name": "Potatoes",
      "emoji": "🥔"
    },
    "lat": -9.5,
    "lon": -75.0,
    "fact": "Peru grows thousands of different kinds of potatoes!"
  },
  {
    "id": "CL",
    "name": "Chile",
    "continent": "southAmerica",
    "capital": "Santiago",
    "population": "about 20 million",
    "language": "Spanish",
    "greeting": "¡Hola!",
    "landmark": {
      "name": "Easter Island statues",
      "emoji": "🗿"
    },
    "animal": {
      "name": "Humboldt penguin",
      "emoji": "🐧"
    },
    "food": {
      "name": "Corn pie",
      "emoji": "🌽"
    },
    "lat": -33.0,
    "lon": -71.0,
    "fact": "Chile is very long and thin. It is over 4,000 kilometers long!"
  },
  {
    "id": "CO",
    "name": "Colombia",
    "continent": "southAmerica",
    "capital": "Bogotá",
    "population": "about 52 million",
    "language": "Spanish",
    "greeting": "¡Hola!",
    "landmark": {
      "name": "River of Five Colors",
      "emoji": "🌈"
    },
    "animal": {
      "name": "Spectacled bear",
      "emoji": "🐻"
    },
    "food": {
      "name": "Arepas",
      "emoji": "🫓"
    },
    "lat": 4.0,
    "lon": -73.0,
    "fact": "Colombia has more kinds of birds than any other country."
  },
  {
    "id": "EC",
    "name": "Ecuador",
    "continent": "southAmerica",
    "capital": "Quito",
    "population": "about 18 million",
    "language": "Spanish",
    "greeting": "¡Hola!",
    "landmark": {
      "name": "Galápagos Islands",
      "emoji": "🏝️"
    },
    "animal": {
      "name": "Giant tortoise",
      "emoji": "🐢"
    },
    "food": {
      "name": "Bananas",
      "emoji": "🍌"
    },
    "lat": -1.5,
    "lon": -78.0,
    "fact": "Ecuador is named after the equator, the imaginary line around the middle of the Earth."
  },
  {
    "id": "GB",
    "name": "United Kingdom",
    "continent": "europe",
    "capital": "London",
    "population": "about 68 million",
    "language": "English",
    "greeting": "Hello!",
    "landmark": {
      "name": "Big Ben",
      "emoji": "🕰️"
    },
    "animal": {
      "name": "Hedgehog",
      "emoji": "🦔"
    },
    "food": {
      "name": "Fish and chips",
      "emoji": "🍟"
    },
    "lat": 54.0,
    "lon": -2.0,
    "fact": "The United Kingdom is made of four countries: England, Scotland, Wales and Northern Ireland."
  },
  {
    "id": "FR",
    "name": "France",
    "continent": "europe",
    "capital": "Paris",
    "population": "about 68 million",
    "language": "French",
    "greeting": "Bonjour!",
    "landmark": {
      "name": "Eiffel Tower",
      "emoji": "🗼"
    },
    "animal": {
      "name": "Rooster",
      "emoji": "🐓"
    },
    "food": {
      "name": "Croissant",
      "emoji": "🥐"
    },
    "lat": 46.6,
    "lon": 2.4,
    "fact": "France is the most visited country in the world."
  },
  {
    "id": "DE",
    "name": "Germany",
    "continent": "europe",
    "capital": "Berlin",
    "population": "about 84 million",
    "language": "German",
    "greeting": "Hallo!",
    "landmark": {
      "name": "Neuschwanstein Castle",
      "emoji": "🏰"
    },
    "animal": {
      "name": "Dachshund",
      "emoji": "🐕"
    },
    "food": {
      "name": "Pretzel",
      "emoji": "🥨"
    },
    "lat": 51.0,
    "lon": 10.0,
    "fact": "Germany has more than 20,000 castles!"
  },
  {
    "id": "IT",
    "name": "Italy",
    "continent": "europe",
    "capital": "Rome",
    "population": "about 59 million",
    "language": "Italian",
    "greeting": "Ciao!",
    "landmark": {
      "name": "Colosseum",
      "emoji": "🏟️"
    },
    "animal": {
      "name": "Wolf",
      "emoji": "🐺"
    },
    "food": {
      "name": "Pizza",
      "emoji": "🍕"
    },
    "lat": 42.8,
    "lon": 12.5,
    "fact": "Italy is shaped like a boot kicking a ball."
  },
  {
    "id": "ES",
    "name": "Spain",
    "continent": "europe",
    "capital": "Madrid",
    "population": "about 48 million",
    "language": "Spanish",
    "greeting": "¡Hola!",
    "landmark": {
      "name": "Sagrada Família",
      "emoji": "⛪"
    },
    "animal": {
      "name": "Bull",
      "emoji": "🐂"
    },
    "food": {
      "name": "Paella",
      "emoji": "🥘"
    },
    "lat": 40.0,
    "lon": -4.0,
    "fact": "Spain grows more olives than any other country."
  },
  {
    "id": "GR",
    "name": "Greece",
    "continent": "europe",
    "capital": "Athens",
    "population": "about 10 million",
    "language": "Greek",
    "greeting": "Yassou!",
    "landmark": {
      "name": "Parthenon",
      "emoji": "🏛️"
    },
    "animal": {
      "name": "Dolphin",
      "emoji": "🐬"
    },
    "food": {
      "name": "Olives",
      "emoji": "🫒"
    },
    "lat": 39.0,
    "lon": 22.0,
    "fact": "The first Olympic Games were held in Greece almost 3,000 years ago."
  },
  {
    "id": "NL",
    "name": "Netherlands",
    "continent": "europe",
    "capital": "Amsterdam",
    "population": "about 18 million",
    "language": "Dutch",
    "greeting": "Hallo!",
    "landmark": {
      "name": "Tulip fields",
      "emoji": "🌷"
    },
    "animal": {
      "name": "Cow",
      "emoji": "🐄"
    },
    "food": {
      "name": "Cheese",
      "emoji": "🧀"
    },
    "lat": 52.2,
    "lon": 5.5,
    "fact": "There are more bikes than people in the Netherlands!"
  },
  {
    "id": "NO",
    "name": "Norway",
    "continent": "europe",
    "capital": "Oslo",
    "population": "about 5.5 million",
    "language": "Norwegian",
    "greeting": "Hei!",
    "landmark": {
      "name": "Fjords",
      "emoji": "🏔️"
    },
    "animal": {
      "name": "Reindeer",
      "emoji": "🦌"
    },
    "food": {
      "name": "Salmon",
      "emoji": "🐟"
    },
    "lat": 62.0,
    "lon": 10.0,
    "fact": "In the far north of Norway, the sun doesn't set for weeks in summer."
  },
  {
    "id": "RU",
    "name": "Russia",
    "continent": "europe",
    "capital": "Moscow",
    "population": "about 144 million",
    "language": "Russian",
    "greeting": "Privet!",
    "landmark": {
      "name": "St. Basil's Cathedral",
      "emoji": "⛪"
    },
    "animal": {
      "name": "Brown bear",
      "emoji": "🐻"
    },
    "food": {
      "name": "Blini pancakes",
      "emoji": "🥞"
    },
    "lat": 56.0,
    "lon": 38.0,
    "fact": "Russia is the biggest country in the world. It is in both Europe and Asia!"
  },
  {
    "id": "PT",
    "name": "Portugal",
    "continent": "europe",
    "capital": "Lisbon",
    "population": "about 10 million",
    "language": "Portuguese",
    "greeting": "Olá!",
    "landmark": {
      "name": "Belém Tower",
      "emoji": "🏰"
    },
    "animal": {
      "name": "Iberian lynx",
      "emoji": "🐈"
    },
    "food": {
      "name": "Custard tarts",
      "emoji": "🥧"
    },
    "lat": 39.5,
    "lon": -8.0,
    "fact": "Portugal makes more cork than any other country. Cork comes from tree bark!"
  },
  {
    "id": "IE",
    "name": "Ireland",
    "continent": "europe",
    "capital": "Dublin",
    "population": "about 5 million",
    "language": "English and Irish",
    "greeting": "Dia dhuit!",
    "landmark": {
      "name": "Cliffs of Moher",
      "emoji": "🌊"
    },
    "animal": {
      "name": "Sheep",
      "emoji": "🐑"
    },
    "food": {
      "name": "Irish stew",
      "emoji": "🍲"
    },
    "lat": 53.2,
    "lon": -8.0,
    "fact": "Ireland is called the Emerald Isle because it is so green."
  },
  {
    "id": "CH",
    "name": "Switzerland",
    "continent": "europe",
    "capital": "Bern",
    "population": "about 9 million",
    "language": "German, French, Italian and Romansh",
    "greeting": "Grüezi!",
    "landmark": {
      "name": "Matterhorn mountain",
      "emoji": "🏔️"
    },
    "animal": {
      "name": "Saint Bernard dog",
      "emoji": "🐕"
    },
    "food": {
      "name": "Chocolate",
      "emoji": "🍫"
    },
    "lat": 46.8,
    "lon": 8.2,
    "fact": "Switzerland has four official languages!"
  },
  {
    "id": "IS",
    "name": "Iceland",
    "continent": "europe",
    "capital": "Reykjavík",
    "population": "about 400 thousand",
    "language": "Icelandic",
    "greeting": "Halló!",
    "landmark": {
      "name": "Geysers",
      "emoji": "♨️"
    },
    "animal": {
      "name": "Puffin",
      "emoji": "🐦"
    },
    "food": {
      "name": "Skyr yogurt",
      "emoji": "🥛"
    },
    "lat": 64.9,
    "lon": -18.5,
    "fact": "Iceland has volcanoes and glaciers, so people call it the land of fire and ice."
  },
  {
    "id": "CN",
    "name": "China",
    "continent": "asia",
    "capital": "Beijing",
    "population": "about 1.4 billion",
    "language": "Mandarin Chinese",
    "greeting": "Nǐ hǎo!",
    "landmark": {
      "name": "Great Wall of China",
      "emoji": "🧱"
    },
    "animal": {
      "name": "Giant panda",
      "emoji": "🐼"
    },
    "food": {
      "name": "Dumplings",
      "emoji": "🥟"
    },
    "lat": 35.0,
    "lon": 104.0,
    "fact": "The Great Wall of China is thousands of kilometers long."
  },
  {
    "id": "JP",
    "name": "Japan",
    "continent": "asia",
    "capital": "Tokyo",
    "population": "about 124 million",
    "language": "Japanese",
    "greeting": "Konnichiwa!",
    "landmark": {
      "name": "Mount Fuji",
      "emoji": "🗻"
    },
    "animal": {
      "name": "Snow monkey",
      "emoji": "🐒"
    },
    "food": {
      "name": "Sushi",
      "emoji": "🍣"
    },
    "lat": 36.5,
    "lon": 138.0,
    "fact": "Japan is made of more than 6,000 islands!"
  },
  {
    "id": "IN",
    "name": "India",
    "continent": "asia",
    "capital": "New Delhi",
    "population": "about 1.4 billion",
    "language": "Hindi, English and many more",
    "greeting": "Namaste!",
    "landmark": {
      "name": "Taj Mahal",
      "emoji": "🕌"
    },
    "animal": {
      "name": "Bengal tiger",
      "emoji": "🐅"
    },
    "food": {
      "name": "Curry",
      "emoji": "🍛"
    },
    "lat": 22.0,
    "lon": 79.0,
    "fact": "India is home to more tigers than any other country."
  },
  {
    "id": "KR",
    "name": "South Korea",
    "continent": "asia",
    "capital": "Seoul",
    "population": "about 52 million",
    "language": "Korean",
    "greeting": "Annyeonghaseyo!",
    "landmark": {
      "name": "Gyeongbokgung Palace",
      "emoji": "🏯"
    },
    "animal": {
      "name": "Tiger",
      "emoji": "🐯"
    },
    "food": {
      "name": "Kimchi",
      "emoji": "🥬"
    },
    "lat": 36.5,
    "lon": 127.8,
    "fact": "Korean writing, called Hangul, was invented by a king to help everyone learn to read."
  },
  {
    "id": "TH",
    "name": "Thailand",
    "continent": "asia",
    "capital": "Bangkok",
    "population": "about 66 million",
    "language": "Thai",
    "greeting": "Sawasdee!",
    "landmark": {
      "name": "Grand Palace",
      "emoji": "🛕"
    },
    "animal": {
      "name": "Elephant",
      "emoji": "🐘"
    },
    "food": {
      "name": "Pad Thai",
      "emoji": "🍜"
    },
    "lat": 15.0,
    "lon": 101.0,
    "fact": "The elephant is Thailand's national animal."
  },
  {
    "id": "VN",
    "name": "Vietnam",
    "continent": "asia",
    "capital": "Hanoi",
    "population": "about 100 million",
    "language": "Vietnamese",
    "greeting": "Xin chào!",
    "landmark": {
      "name": "Hạ Long Bay",
      "emoji": "⛵"
    },
    "animal": {
      "name": "Water buffalo",
      "emoji": "🐃"
    },
    "food": {
      "name": "Phở noodle soup",
      "emoji": "🍜"
    },
    "lat": 16.0,
    "lon": 107.8,
    "fact": "Vietnam has one of the biggest caves in the world. It even has its own jungle inside!"
  },
  {
    "id": "ID",
    "name": "Indonesia",
    "continent": "asia",
    "capital": "Jakarta",
    "population": "about 280 million",
    "language": "Indonesian",
    "greeting": "Halo!",
    "landmark": {
      "name": "Borobudur Temple",
      "emoji": "🛕"
    },
    "animal": {
      "name": "Komodo dragon",
      "emoji": "🦎"
    },
    "food": {
      "name": "Fried rice",
      "emoji": "🍚"
    },
    "lat": -2.5,
    "lon": 118.0,
    "fact": "Indonesia is made of more than 17,000 islands!"
  },
  {
    "id": "PH",
    "name": "Philippines",
    "continent": "asia",
    "capital": "Manila",
    "population": "about 115 million",
    "language": "Filipino and English",
    "greeting": "Kumusta!",
    "landmark": {
      "name": "Chocolate Hills",
      "emoji": "⛰️"
    },
    "animal": {
      "name": "Tarsier",
      "emoji": "🐒"
    },
    "food": {
      "name": "Mango",
      "emoji": "🥭"
    },
    "lat": 12.5,
    "lon": 122.0,
    "fact": "The tarsier has huge eyes. Each eye is as big as its brain!"
  },
  {
    "id": "NP",
    "name": "Nepal",
    "continent": "asia",
    "capital": "Kathmandu",
    "population": "about 30 million",
    "language": "Nepali",
    "greeting": "Namaste!",
    "landmark": {
      "name": "Mount Everest",
      "emoji": "🏔️"
    },
    "animal": {
      "name": "Snow leopard",
      "emoji": "🐆"
    },
    "food": {
      "name": "Momos",
      "emoji": "🥟"
    },
    "lat": 28.2,
    "lon": 84.0,
    "fact": "Nepal's flag is the only national flag that is not a rectangle."
  },
  {
    "id": "MN",
    "name": "Mongolia",
    "continent": "asia",
    "capital": "Ulaanbaatar",
    "population": "about 3.5 million",
    "language": "Mongolian",
    "greeting": "Sain baina uu!",
    "landmark": {
      "name": "Gobi Desert",
      "emoji": "🏜️"
    },
    "animal": {
      "name": "Horse",
      "emoji": "🐎"
    },
    "food": {
      "name": "Milk tea",
      "emoji": "🍵"
    },
    "lat": 46.8,
    "lon": 103.0,
    "fact": "Mongolia has more horses than people!"
  },
  {
    "id": "SA",
    "name": "Saudi Arabia",
    "continent": "asia",
    "capital": "Riyadh",
    "population": "about 35 million",
    "language": "Arabic",
    "greeting": "Marhaba!",
    "landmark": {
      "name": "Desert sand dunes",
      "emoji": "🏜️"
    },
    "animal": {
      "name": "Camel",
      "emoji": "🐪"
    },
    "food": {
      "name": "Dates",
      "emoji": "🌴"
    },
    "lat": 24.0,
    "lon": 45.0,
    "fact": "Saudi Arabia has one of the biggest sand deserts in the world, but no rivers."
  },
  {
    "id": "AE",
    "name": "United Arab Emirates",
    "continent": "asia",
    "capital": "Abu Dhabi",
    "population": "about 10 million",
    "language": "Arabic",
    "greeting": "Marhaba!",
    "landmark": {
      "name": "Burj Khalifa",
      "emoji": "🏙️"
    },
    "animal": {
      "name": "Falcon",
      "emoji": "🦅"
    },
    "food": {
      "name": "Sweet dumplings",
      "emoji": "🍩"
    },
    "lat": 24.0,
    "lon": 54.0,
    "fact": "The Burj Khalifa in Dubai is the tallest building in the world."
  },
  {
    "id": "EG",
    "name": "Egypt",
    "continent": "africa",
    "capital": "Cairo",
    "population": "about 110 million",
    "language": "Arabic",
    "greeting": "Ahlan!",
    "landmark": {
      "name": "Pyramids of Giza",
      "emoji": "🔺"
    },
    "animal": {
      "name": "Cat",
      "emoji": "🐈"
    },
    "food": {
      "name": "Flatbread",
      "emoji": "🫓"
    },
    "lat": 26.8,
    "lon": 30.8,
    "fact": "The Great Pyramid is more than 4,000 years old!"
  },
  {
    "id": "KE",
    "name": "Kenya",
    "continent": "africa",
    "capital": "Nairobi",
    "population": "about 55 million",
    "language": "Swahili and English",
    "greeting": "Jambo!",
    "landmark": {
      "name": "Maasai Mara safari park",
      "emoji": "🦓"
    },
    "animal": {
      "name": "Lion",
      "emoji": "🦁"
    },
    "food": {
      "name": "Ugali",
      "emoji": "🥣"
    },
    "lat": 0.5,
    "lon": 38.0,
    "fact": "Every year, millions of zebras and wildebeest travel across Kenya in the Great Migration."
  },
  {
    "id": "ZA",
    "name": "South Africa",
    "continent": "africa",
    "capital": "Pretoria",
    "population": "about 63 million",
    "language": "12 languages, like Zulu and English",
    "greeting": "Sawubona!",
    "landmark": {
      "name": "Table Mountain",
      "emoji": "⛰️"
    },
    "animal": {
      "name": "Rhino",
      "emoji": "🦏"
    },
    "food": {
      "name": "Braai barbecue",
      "emoji": "🍖"
    },
    "lat": -29.0,
    "lon": 24.0,
    "fact": "South Africa has three capital cities!"
  },
  {
    "id": "NG",
    "name": "Nigeria",
    "continent": "africa",
    "capital": "Abuja",
    "population": "about 225 million",
    "language": "English, Hausa, Yoruba and Igbo",
    "greeting": "Bawo ni!",
    "landmark": {
      "name": "Zuma Rock",
      "emoji": "🪨"
    },
    "animal": {
      "name": "Gorilla",
      "emoji": "🦍"
    },
    "food": {
      "name": "Jollof rice",
      "emoji": "🍚"
    },
    "lat": 9.0,
    "lon": 8.0,
    "fact": "More people live in Nigeria than in any other country in Africa."
  },
  {
    "id": "MA",
    "name": "Morocco",
    "continent": "africa",
    "capital": "Rabat",
    "population": "about 37 million",
    "language": "Arabic and Berber",
    "greeting": "Salam!",
    "landmark": {
      "name": "Blue city of Chefchaouen",
      "emoji": "🏘️"
    },
    "animal": {
      "name": "Barbary macaque",
      "emoji": "🐒"
    },
    "food": {
      "name": "Tagine stew",
      "emoji": "🍲"
    },
    "lat": 31.8,
    "lon": -7.0,
    "fact": "In Morocco there is a town where almost every building is painted blue!"
  },
  {
    "id": "ET",
    "name": "Ethiopia",
    "continent": "africa",
    "capital": "Addis Ababa",
    "population": "about 125 million",
    "language": "Amharic",
    "greeting": "Selam!",
    "landmark": {
      "name": "Rock churches of Lalibela",
      "emoji": "⛪"
    },
    "animal": {
      "name": "Ethiopian wolf",
      "emoji": "🐺"
    },
    "food": {
      "name": "Injera bread",
      "emoji": "🫓"
    },
    "lat": 9.0,
    "lon": 39.5,
    "fact": "Coffee was first discovered in Ethiopia, and its calendar has 13 months!"
  },
  {
    "id": "TZ",
    "name": "Tanzania",
    "continent": "africa",
    "capital": "Dodoma",
    "population": "about 65 million",
    "language": "Swahili and English",
    "greeting": "Habari!",
    "landmark": {
      "name": "Mount Kilimanjaro",
      "emoji": "🏔️"
    },
    "animal": {
      "name": "Giraffe",
      "emoji": "🦒"
    },
    "food": {
      "name": "Pilau rice",
      "emoji": "🍛"
    },
    "lat": -6.4,
    "lon": 35.0,
    "fact": "Mount Kilimanjaro is the tallest mountain in Africa."
  },
  {
    "id": "MG",
    "name": "Madagascar",
    "continent": "africa",
    "capital": "Antananarivo",
    "population": "about 30 million",
    "language": "Malagasy and French",
    "greeting": "Salama!",
    "landmark": {
      "name": "Avenue of the Baobabs",
      "emoji": "🌳"
    },
    "animal": {
      "name": "Lemur",
      "emoji": "🐒"
    },
    "food": {
      "name": "Rice",
      "emoji": "🍚"
    },
    "lat": -19.0,
    "lon": 46.7,
    "fact": "Lemurs live in the wild only on Madagascar and nowhere else on Earth."
  },
  {
    "id": "GH",
    "name": "Ghana",
    "continent": "africa",
    "capital": "Accra",
    "population": "about 34 million",
    "language": "English and Twi",
    "greeting": "Akwaaba!",
    "landmark": {
      "name": "Cape Coast Castle",
      "emoji": "🏰"
    },
    "animal": {
      "name": "Royal python",
      "emoji": "🐍"
    },
    "food": {
      "name": "Cocoa",
      "emoji": "🍫"
    },
    "lat": 7.9,
    "lon": -1.0,
    "fact": "Ghana grows lots of cocoa beans, which are used to make chocolate."
  },
  {
    "id": "AU",
    "name": "Australia",
    "continent": "oceania",
    "capital": "Canberra",
    "population": "about 27 million",
    "language": "English",
    "greeting": "G'day!",
    "landmark": {
      "name": "Sydney Opera House",
      "emoji": "🎭"
    },
    "animal": {
      "name": "Kangaroo",
      "emoji": "🦘"
    },
    "food": {
      "name": "Meat pie",
      "emoji": "🥧"
    },
    "lat": -25.0,
    "lon": 134.0,
    "fact": "Australia is a country and almost a whole continent. It has more kangaroos than people!"
  },
  {
    "id": "NZ",
    "name": "New Zealand",
    "continent": "oceania",
    "capital": "Wellington",
    "population": "about 5 million",
    "language": "English and Māori",
    "greeting": "Kia ora!",
    "landmark": {
      "name": "Milford Sound",
      "emoji": "🏞️"
    },
    "animal": {
      "name": "Kiwi bird",
      "emoji": "🐦"
    },
    "food": {
      "name": "Pavlova",
      "emoji": "🍰"
    },
    "lat": -41.0,
    "lon": 174.0,
    "fact": "The kiwi is a bird that can't fly. People from New Zealand are called Kiwis too!"
  },
  {
    "id": "FJ",
    "name": "Fiji",
    "continent": "oceania",
    "capital": "Suva",
    "population": "about 900 thousand",
    "language": "Fijian, English and Hindi",
    "greeting": "Bula!",
    "landmark": {
      "name": "Coral reefs",
      "emoji": "🪸"
    },
    "animal": {
      "name": "Sea turtle",
      "emoji": "🐢"
    },
    "food": {
      "name": "Coconut",
      "emoji": "🥥"
    },
    "lat": -17.8,
    "lon": 178.0,
    "fact": "Fiji is made of more than 300 islands in the Pacific Ocean."
  },
  {
    "id": "PG",
    "name": "Papua New Guinea",
    "continent": "oceania",
    "capital": "Port Moresby",
    "population": "about 10 million",
    "language": "Tok Pisin, English and Hiri Motu",
    "greeting": "Gude!",
    "landmark": {
      "name": "Mountain rainforests",
      "emoji": "🌴"
    },
    "animal": {
      "name": "Bird of paradise",
      "emoji": "🦜"
    },
    "food": {
      "name": "Sweet potato",
      "emoji": "🍠"
    },
    "lat": -6.3,
    "lon": 145.0,
    "fact": "More than 800 languages are spoken in Papua New Guinea!"
  }
];
