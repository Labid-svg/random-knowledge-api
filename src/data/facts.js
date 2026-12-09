// In-memory dataset of sample facts (resets when the server restarts)
const facts = [
  { id: 1, fact: "Honey never spoils if stored in a sealed container away from moisture.", category: "science" },
  { id: 2, fact: "Octopuses have three hearts and blue, copper-rich blood.", category: "biology" },
  { id: 3, fact: "A day on Venus is longer than a year on Venus.", category: "space" },
  { id: 4, fact: "Wombat poop is cube-shaped, which helps keep it from rolling away.", category: "biology" },
  { id: 5, fact: "Bananas are berries, while strawberries are not.", category: "botany" },
  { id: 6, fact: "Water can boil and freeze at the same time at the triple point.", category: "physics" },
  { id: 7, fact: "Sharks existed on Earth before trees appeared.", category: "history" },
  { id: 8, fact: "A group of flamingos is called a flamboyance.", category: "language" },
  { id: 9, fact: "Light from the Sun takes about 8 minutes and 20 seconds to reach Earth.", category: "space" },
  { id: 10, fact: "The Eiffel Tower can grow taller by up to 15 cm on hot summer days due to thermal expansion.", category: "physics" },
  { id: 11, fact: "Sea otters hold hands while sleeping so they do not drift apart.", category: "biology" }
];

module.exports = facts;
