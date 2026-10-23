import Foundation

/// All of the app's geography content. Everything is bundled in the app, so it works offline.
enum GeoData {
    static let continents: [Continent] = [
        Continent(id: .northAmerica, name: "North America", emoji: "🦅", latitude: 48, longitude: -100,
                  size: "3rd biggest continent",
                  funFact: "North America has the world's biggest island, Greenland, which is covered in ice!"),
        Continent(id: .southAmerica, name: "South America", emoji: "🦜", latitude: -15, longitude: -60,
                  size: "4th biggest continent",
                  funFact: "South America has the Amazon, the biggest rainforest on Earth. It is home to millions of kinds of bugs, birds and animals."),
        Continent(id: .europe, name: "Europe", emoji: "🏰", latitude: 52, longitude: 15,
                  size: "6th biggest continent",
                  funFact: "Europe is small but has lots of countries. Many of them are so close you can visit two in one day!"),
        Continent(id: .africa, name: "Africa", emoji: "🦁", latitude: 5, longitude: 20,
                  size: "2nd biggest continent",
                  funFact: "Africa has 54 countries, more than any other continent. It also has the Sahara, a giant hot desert."),
        Continent(id: .asia, name: "Asia", emoji: "🐼", latitude: 42, longitude: 92,
                  size: "The biggest continent",
                  funFact: "Asia is the biggest continent, and more people live there than everywhere else put together. It has Mount Everest, the tallest mountain!"),
        Continent(id: .oceania, name: "Oceania", emoji: "🦘", latitude: -24, longitude: 138,
                  size: "The smallest continent",
                  funFact: "Oceania is made of Australia and thousands of islands in the Pacific Ocean. Kangaroos and koalas live there."),
        Continent(id: .antarctica, name: "Antarctica", emoji: "🐧", latitude: -80, longitude: 20,
                  size: "5th biggest continent",
                  funFact: "Antarctica is the coldest place on Earth. No one lives there all the time, but scientists and lots of penguins do visit!")
    ]

    static let oceans: [Ocean] = [
        Ocean(id: "pacific", name: "Pacific Ocean", emoji: "🐋", latitude: 0, longitude: -150,
              funFact: "The Pacific is the biggest and deepest ocean. All of the land on Earth could fit inside it!"),
        Ocean(id: "atlantic", name: "Atlantic Ocean", emoji: "🐬", latitude: 20, longitude: -40,
              funFact: "The Atlantic is the second biggest ocean. It sits between the Americas, Europe and Africa."),
        Ocean(id: "indian", name: "Indian Ocean", emoji: "🐢", latitude: -20, longitude: 80,
              funFact: "The Indian Ocean is the warmest ocean. Sea turtles love its warm water."),
        Ocean(id: "southern", name: "Southern Ocean", emoji: "🐧", latitude: -62, longitude: -100,
              funFact: "The Southern Ocean goes all the way around Antarctica. It is very cold and windy!"),
        Ocean(id: "arctic", name: "Arctic Ocean", emoji: "🐻‍❄️", latitude: 84, longitude: 0,
              funFact: "The Arctic is the smallest ocean. It is near the North Pole and often frozen, so polar bears can walk on it.")
    ]

    static let countries: [Country] = [
        // North America
        c("US", "United States", .northAmerica, "Washington, D.C.", "about 335 million", "English", "Hello!",
          ("Statue of Liberty", "🗽"), ("Bald eagle", "🦅"), ("Hamburger", "🍔"), 39, -98,
          "The United States has 50 states. Alaska and Hawaii are far away from the others!"),
        c("CA", "Canada", .northAmerica, "Ottawa", "about 40 million", "English and French", "Hello! Bonjour!",
          ("Niagara Falls", "💦"), ("Moose", "🫎"), ("Maple syrup", "🍁"), 58, -100,
          "Canada has more lakes than any other country in the world."),
        c("MX", "Mexico", .northAmerica, "Mexico City", "about 130 million", "Spanish", "¡Hola!",
          ("Chichén Itzá pyramid", "🏛️"), ("Jaguar", "🐆"), ("Tacos", "🌮"), 23, -102,
          "Chocolate was first made into a drink in Mexico long, long ago."),
        c("CU", "Cuba", .northAmerica, "Havana", "about 11 million", "Spanish", "¡Hola!",
          ("Old Havana", "🚗"), ("Cuban crocodile", "🐊"), ("Cuban sandwich", "🥪"), 21.5, -79,
          "Cuba is home to the bee hummingbird, the smallest bird in the world."),
        c("JM", "Jamaica", .northAmerica, "Kingston", "about 3 million", "English", "Wah gwaan!",
          ("Dunn's River Falls", "💦"), ("Doctor bird", "🐦"), ("Jerk chicken", "🍗"), 18.1, -77.3,
          "Jamaica is famous for reggae music and very fast runners."),
        c("CR", "Costa Rica", .northAmerica, "San José", "about 5 million", "Spanish", "¡Pura vida!",
          ("Arenal Volcano", "🌋"), ("Sloth", "🦥"), ("Rice and beans", "🫘"), 9.9, -84,
          "Costa Rica has no army. It looks after its rainforests and animals instead."),

        // South America
        c("BR", "Brazil", .southAmerica, "Brasília", "about 212 million", "Portuguese", "Olá!",
          ("Amazon rainforest", "🌳"), ("Macaw", "🦜"), ("Açaí bowl", "🫐"), -10, -52,
          "Brazil is the biggest country in South America, and most of the Amazon rainforest is there."),
        c("AR", "Argentina", .southAmerica, "Buenos Aires", "about 46 million", "Spanish", "¡Hola!",
          ("Iguazú Falls", "💦"), ("Guanaco", "🦙"), ("Empanadas", "🥟"), -36, -64,
          "Some of the biggest dinosaurs ever found lived in Argentina."),
        c("PE", "Peru", .southAmerica, "Lima", "about 34 million", "Spanish and Quechua", "¡Hola!",
          ("Machu Picchu", "⛰️"), ("Llama", "🦙"), ("Potatoes", "🥔"), -9.5, -75,
          "Peru grows thousands of different kinds of potatoes!"),
        c("CL", "Chile", .southAmerica, "Santiago", "about 20 million", "Spanish", "¡Hola!",
          ("Easter Island statues", "🗿"), ("Humboldt penguin", "🐧"), ("Corn pie", "🌽"), -33, -71,
          "Chile is very long and thin. It is over 4,000 kilometers long!"),
        c("CO", "Colombia", .southAmerica, "Bogotá", "about 52 million", "Spanish", "¡Hola!",
          ("River of Five Colors", "🌈"), ("Spectacled bear", "🐻"), ("Arepas", "🫓"), 4, -73,
          "Colombia has more kinds of birds than any other country."),
        c("EC", "Ecuador", .southAmerica, "Quito", "about 18 million", "Spanish", "¡Hola!",
          ("Galápagos Islands", "🏝️"), ("Giant tortoise", "🐢"), ("Bananas", "🍌"), -1.5, -78,
          "Ecuador is named after the equator, the imaginary line around the middle of the Earth."),

        // Europe
        c("GB", "United Kingdom", .europe, "London", "about 68 million", "English", "Hello!",
          ("Big Ben", "🕰️"), ("Hedgehog", "🦔"), ("Fish and chips", "🍟"), 54, -2,
          "The United Kingdom is made of four countries: England, Scotland, Wales and Northern Ireland."),
        c("FR", "France", .europe, "Paris", "about 68 million", "French", "Bonjour!",
          ("Eiffel Tower", "🗼"), ("Rooster", "🐓"), ("Croissant", "🥐"), 46.6, 2.4,
          "France is the most visited country in the world."),
        c("DE", "Germany", .europe, "Berlin", "about 84 million", "German", "Hallo!",
          ("Neuschwanstein Castle", "🏰"), ("Dachshund", "🐕"), ("Pretzel", "🥨"), 51, 10,
          "Germany has more than 20,000 castles!"),
        c("IT", "Italy", .europe, "Rome", "about 59 million", "Italian", "Ciao!",
          ("Colosseum", "🏟️"), ("Wolf", "🐺"), ("Pizza", "🍕"), 42.8, 12.5,
          "Italy is shaped like a boot kicking a ball."),
        c("ES", "Spain", .europe, "Madrid", "about 48 million", "Spanish", "¡Hola!",
          ("Sagrada Família", "⛪"), ("Bull", "🐂"), ("Paella", "🥘"), 40, -4,
          "Spain grows more olives than any other country."),
        c("GR", "Greece", .europe, "Athens", "about 10 million", "Greek", "Yassou!",
          ("Parthenon", "🏛️"), ("Dolphin", "🐬"), ("Olives", "🫒"), 39, 22,
          "The first Olympic Games were held in Greece almost 3,000 years ago."),
        c("NL", "Netherlands", .europe, "Amsterdam", "about 18 million", "Dutch", "Hallo!",
          ("Tulip fields", "🌷"), ("Cow", "🐄"), ("Cheese", "🧀"), 52.2, 5.5,
          "There are more bikes than people in the Netherlands!"),
        c("NO", "Norway", .europe, "Oslo", "about 5.5 million", "Norwegian", "Hei!",
          ("Fjords", "🏔️"), ("Reindeer", "🦌"), ("Salmon", "🐟"), 62, 10,
          "In the far north of Norway, the sun doesn't set for weeks in summer."),
        c("RU", "Russia", .europe, "Moscow", "about 144 million", "Russian", "Privet!",
          ("St. Basil's Cathedral", "⛪"), ("Brown bear", "🐻"), ("Blini pancakes", "🥞"), 56, 38,
          "Russia is the biggest country in the world. It is in both Europe and Asia!"),
        c("PT", "Portugal", .europe, "Lisbon", "about 10 million", "Portuguese", "Olá!",
          ("Belém Tower", "🏰"), ("Iberian lynx", "🐈"), ("Custard tarts", "🥧"), 39.5, -8,
          "Portugal makes more cork than any other country. Cork comes from tree bark!"),
        c("IE", "Ireland", .europe, "Dublin", "about 5 million", "English and Irish", "Dia dhuit!",
          ("Cliffs of Moher", "🌊"), ("Sheep", "🐑"), ("Irish stew", "🍲"), 53.2, -8,
          "Ireland is called the Emerald Isle because it is so green."),
        c("CH", "Switzerland", .europe, "Bern", "about 9 million", "German, French, Italian and Romansh", "Grüezi!",
          ("Matterhorn mountain", "🏔️"), ("Saint Bernard dog", "🐕"), ("Chocolate", "🍫"), 46.8, 8.2,
          "Switzerland has four official languages!"),
        c("IS", "Iceland", .europe, "Reykjavík", "about 400 thousand", "Icelandic", "Halló!",
          ("Geysers", "♨️"), ("Puffin", "🐦"), ("Skyr yogurt", "🥛"), 64.9, -18.5,
          "Iceland has volcanoes and glaciers, so people call it the land of fire and ice."),

        // Asia
        c("CN", "China", .asia, "Beijing", "about 1.4 billion", "Mandarin Chinese", "Nǐ hǎo!",
          ("Great Wall of China", "🧱"), ("Giant panda", "🐼"), ("Dumplings", "🥟"), 35, 104,
          "The Great Wall of China is thousands of kilometers long."),
        c("JP", "Japan", .asia, "Tokyo", "about 124 million", "Japanese", "Konnichiwa!",
          ("Mount Fuji", "🗻"), ("Snow monkey", "🐒"), ("Sushi", "🍣"), 36.5, 138,
          "Japan is made of more than 6,000 islands!"),
        c("IN", "India", .asia, "New Delhi", "about 1.4 billion", "Hindi, English and many more", "Namaste!",
          ("Taj Mahal", "🕌"), ("Bengal tiger", "🐅"), ("Curry", "🍛"), 22, 79,
          "India is home to more tigers than any other country."),
        c("KR", "South Korea", .asia, "Seoul", "about 52 million", "Korean", "Annyeonghaseyo!",
          ("Gyeongbokgung Palace", "🏯"), ("Tiger", "🐯"), ("Kimchi", "🥬"), 36.5, 127.8,
          "Korean writing, called Hangul, was invented by a king to help everyone learn to read."),
        c("TH", "Thailand", .asia, "Bangkok", "about 66 million", "Thai", "Sawasdee!",
          ("Grand Palace", "🛕"), ("Elephant", "🐘"), ("Pad Thai", "🍜"), 15, 101,
          "The elephant is Thailand's national animal."),
        c("VN", "Vietnam", .asia, "Hanoi", "about 100 million", "Vietnamese", "Xin chào!",
          ("Hạ Long Bay", "⛵"), ("Water buffalo", "🐃"), ("Phở noodle soup", "🍜"), 16, 107.8,
          "Vietnam has one of the biggest caves in the world. It even has its own jungle inside!"),
        c("ID", "Indonesia", .asia, "Jakarta", "about 280 million", "Indonesian", "Halo!",
          ("Borobudur Temple", "🛕"), ("Komodo dragon", "🦎"), ("Fried rice", "🍚"), -2.5, 118,
          "Indonesia is made of more than 17,000 islands!"),
        c("PH", "Philippines", .asia, "Manila", "about 115 million", "Filipino and English", "Kumusta!",
          ("Chocolate Hills", "⛰️"), ("Tarsier", "🐒"), ("Mango", "🥭"), 12.5, 122,
          "The tarsier has huge eyes. Each eye is as big as its brain!"),
        c("NP", "Nepal", .asia, "Kathmandu", "about 30 million", "Nepali", "Namaste!",
          ("Mount Everest", "🏔️"), ("Snow leopard", "🐆"), ("Momos", "🥟"), 28.2, 84,
          "Nepal's flag is the only national flag that is not a rectangle."),
        c("MN", "Mongolia", .asia, "Ulaanbaatar", "about 3.5 million", "Mongolian", "Sain baina uu!",
          ("Gobi Desert", "🏜️"), ("Horse", "🐎"), ("Milk tea", "🍵"), 46.8, 103,
          "Mongolia has more horses than people!"),
        c("SA", "Saudi Arabia", .asia, "Riyadh", "about 35 million", "Arabic", "Marhaba!",
          ("Desert sand dunes", "🏜️"), ("Camel", "🐪"), ("Dates", "🌴"), 24, 45,
          "Saudi Arabia has one of the biggest sand deserts in the world, but no rivers."),
        c("AE", "United Arab Emirates", .asia, "Abu Dhabi", "about 10 million", "Arabic", "Marhaba!",
          ("Burj Khalifa", "🏙️"), ("Falcon", "🦅"), ("Sweet dumplings", "🍩"), 24, 54,
          "The Burj Khalifa in Dubai is the tallest building in the world."),

        // Africa
        c("EG", "Egypt", .africa, "Cairo", "about 110 million", "Arabic", "Ahlan!",
          ("Pyramids of Giza", "🔺"), ("Cat", "🐈"), ("Flatbread", "🫓"), 26.8, 30.8,
          "The Great Pyramid is more than 4,000 years old!"),
        c("KE", "Kenya", .africa, "Nairobi", "about 55 million", "Swahili and English", "Jambo!",
          ("Maasai Mara safari park", "🦓"), ("Lion", "🦁"), ("Ugali", "🥣"), 0.5, 38,
          "Every year, millions of zebras and wildebeest travel across Kenya in the Great Migration."),
        c("ZA", "South Africa", .africa, "Pretoria", "about 63 million", "12 languages, like Zulu and English", "Sawubona!",
          ("Table Mountain", "⛰️"), ("Rhino", "🦏"), ("Braai barbecue", "🍖"), -29, 24,
          "South Africa has three capital cities!"),
        c("NG", "Nigeria", .africa, "Abuja", "about 225 million", "English, Hausa, Yoruba and Igbo", "Bawo ni!",
          ("Zuma Rock", "🪨"), ("Gorilla", "🦍"), ("Jollof rice", "🍚"), 9, 8,
          "More people live in Nigeria than in any other country in Africa."),
        c("MA", "Morocco", .africa, "Rabat", "about 37 million", "Arabic and Berber", "Salam!",
          ("Blue city of Chefchaouen", "🏘️"), ("Barbary macaque", "🐒"), ("Tagine stew", "🍲"), 31.8, -7,
          "In Morocco there is a town where almost every building is painted blue!"),
        c("ET", "Ethiopia", .africa, "Addis Ababa", "about 125 million", "Amharic", "Selam!",
          ("Rock churches of Lalibela", "⛪"), ("Ethiopian wolf", "🐺"), ("Injera bread", "🫓"), 9, 39.5,
          "Coffee was first discovered in Ethiopia, and its calendar has 13 months!"),
        c("TZ", "Tanzania", .africa, "Dodoma", "about 65 million", "Swahili and English", "Habari!",
          ("Mount Kilimanjaro", "🏔️"), ("Giraffe", "🦒"), ("Pilau rice", "🍛"), -6.4, 35,
          "Mount Kilimanjaro is the tallest mountain in Africa."),
        c("MG", "Madagascar", .africa, "Antananarivo", "about 30 million", "Malagasy and French", "Salama!",
          ("Avenue of the Baobabs", "🌳"), ("Lemur", "🐒"), ("Rice", "🍚"), -19, 46.7,
          "Lemurs live in the wild only on Madagascar and nowhere else on Earth."),
        c("GH", "Ghana", .africa, "Accra", "about 34 million", "English and Twi", "Akwaaba!",
          ("Cape Coast Castle", "🏰"), ("Royal python", "🐍"), ("Cocoa", "🍫"), 7.9, -1,
          "Ghana grows lots of cocoa beans, which are used to make chocolate."),

        // Oceania
        c("AU", "Australia", .oceania, "Canberra", "about 27 million", "English", "G'day!",
          ("Sydney Opera House", "🎭"), ("Kangaroo", "🦘"), ("Meat pie", "🥧"), -25, 134,
          "Australia is a country and almost a whole continent. It has more kangaroos than people!"),
        c("NZ", "New Zealand", .oceania, "Wellington", "about 5 million", "English and Māori", "Kia ora!",
          ("Milford Sound", "🏞️"), ("Kiwi bird", "🐦"), ("Pavlova", "🍰"), -41, 174,
          "The kiwi is a bird that can't fly. People from New Zealand are called Kiwis too!"),
        c("FJ", "Fiji", .oceania, "Suva", "about 900 thousand", "Fijian, English and Hindi", "Bula!",
          ("Coral reefs", "🪸"), ("Sea turtle", "🐢"), ("Coconut", "🥥"), -17.8, 178,
          "Fiji is made of more than 300 islands in the Pacific Ocean."),
        c("PG", "Papua New Guinea", .oceania, "Port Moresby", "about 10 million", "Tok Pisin, English and Hiri Motu", "Gude!",
          ("Mountain rainforests", "🌴"), ("Bird of paradise", "🦜"), ("Sweet potato", "🍠"), -6.3, 145,
          "More than 800 languages are spoken in Papua New Guinea!")
    ]

    static func continent(_ id: ContinentID) -> Continent {
        continents.first { $0.id == id }!
    }

    static func countries(in continent: ContinentID) -> [Country] {
        countries.filter { $0.continent == continent }
    }

    static func country(id: String) -> Country? {
        countries.first { $0.id == id }
    }

    private static func c(
        _ id: String, _ name: String, _ continent: ContinentID, _ capital: String, _ population: String,
        _ language: String, _ greeting: String,
        _ landmark: (String, String), _ animal: (String, String), _ food: (String, String),
        _ latitude: Double, _ longitude: Double, _ funFact: String
    ) -> Country {
        Country(
            id: id, name: name, continent: continent, capital: capital, population: population,
            language: language, greeting: greeting,
            landmark: Picture(name: landmark.0, emoji: landmark.1),
            animal: Picture(name: animal.0, emoji: animal.1),
            food: Picture(name: food.0, emoji: food.1),
            latitude: latitude, longitude: longitude, funFact: funFact
        )
    }
}
