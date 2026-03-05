mammothObj =   {
  "name": "Wooly Mammoth",
  "description": "The Wooly Mammoth was one of the last in a long line of great mammoths to go extinct. Thanks to the discovery of frozen carcasses this is one of the best studied prehistoric animals",
  "diet": "The Wooly Mammoth was a herbivore and ate mostly grass, as well as other plants and flowers.",
  "size": "Wooly Mammoths grew to around 4 metres tall (13 feet). They weighed approximately 6 tons. Comparable to modern day African Elephants.",
  "habitat": "The Wooly Mammoth thrived in the Arctic Tundra as well as an ecosystem conveniently named the Mammoth Steppe. They spanned all the way from modern North Western Canada through North Asia and Europe, as far south as Spain.",
  "era": "This great creature lived from the Pliocene epoch, 5 million years ago all the way to the Holocene epoch when they went extinct about 4000 years ago.",
  "images": [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Wooly_Mammoth-RBC.jpg/640px-Wooly_Mammoth-RBC.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Mammuthus_primigenius_%28baby_woolly_mammoth%29_%28Late_Pleistocene%2C_42_ka%3B_Yamal_Peninsula%2C_Siberia%2C_Russia%29_1_%2834834312015%29.jpg/640px-Mammuthus_primigenius_%28baby_woolly_mammoth%29_%28Late_Pleistocene%2C_42_ka%3B_Yamal_Peninsula%2C_Siberia%2C_Russia%29_1_%2834834312015%29.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/A_Herd_of_Mammoths_-_Kira_Sokolovskaia.jpg/640px-A_Herd_of_Mammoths_-_Kira_Sokolovskaia.jpg"
  ],
  "predators": "The Wooly Mammoth protected itself from any predators willing to take on the giant Mammoth using its huge tusks.",
  "notable": "Lyuba (Russian for love) is the best preserved mammoth ever found. This young mammoth was found with her mother's milk still in her stomach, along with pollen, algae, and mammoth dung.",
  "behavior": "Mammoths lived in herds and are believed to have been just as intelligent as modern day elephants.",
  "id": 1
},


console.log(mammothObj.name);
document.getElementById("mammoth_title").textContent += mammothObj.name;

document.getElementById("mammoth_intro").textContent = mammothObj.introText;
document.getElementById("mammoth_diet").textContent = mammothObj.diet;
document.getElementById("mammoth_size").textContent = mammothObj.size;
document.getElementById("mammoth_habitat").textContent = mammothObj.habitat;
document.getElementById("mammoth_era").textContent = mammothObj.era;

document.getElementById("img1").src = mammothObj.photo1;
document.getElementById("caption1").textContent = mammothObj.desc1;
document.getElementById("caption2").textContent = mammothObj.desc2;
document.getElementById("caption3").textContent = mammothObj.desc3;
document.getElementById("img2").src = mammothObj.photo2;
document.getElementById("img3").src = mammothObj.photo3;


