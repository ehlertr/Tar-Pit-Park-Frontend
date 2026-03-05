slothObj =   {
  "name": "Giant Ground Sloth",
  "description": "The giant ground sloth was far different than modern day sloths. These sloths were nearly the size of today's elephants and are theorized to be hairless as well.",
  "diet": "Ground sloths were herbivores, feasting on leaves like Yucca, Agave, and grasses. They are also theorized to have eaten and passed avocados, which would have gone extinct with the ground sloths if not for human cultivation.",
  "size": "These were some of the largest mammals of all time, from head to tail they were nearly 6m (20ft) and weighed up to 4 tons. Dwarfed only by the mammoths of its time.",
  "habitat": "These sloths were native to South America and southern North America. Their vast appetites necessitated a lush environment.",
  "era": "Ground sloths moved into North America about 8 million years ago and lived and thrived until the end of the Pleistocene era, about 12,000 years ago.",
  "images": [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Giant_ground_sloth_NCMNS.jpg/640px-Giant_ground_sloth_NCMNS.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Megatherium_americanum.jpg/640px-Megatherium_americanum.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Megatherium_NT_small.jpg/640px-Megatherium_NT_small.jpg"
  ],
  "predators": "When standing on their hind legs they were even taller and could reach as high as modern giraffes.",
  "notable": "These sloths are believed to have lived in groups, comparative to the way that hippos live today. They are believed to have spent long hours relaxing in pools and other bodies of water.",
  "behavior": "These sloths had special teeth and mouths that were perfect for selecting the best fruits and plants and then grinding them up to eat.",
  "id": 3
}

document.getElementById("sloth_title").textContent += slothObj.name;

document.getElementById("sloth_intro").textContent = slothObj.introText;
document.getElementById("sloth_diet").textContent = slothObj.diet;
document.getElementById("sloth_size").textContent = slothObj.size;
document.getElementById("sloth_habitat").textContent = slothObj.habitat;
document.getElementById("sloth_era").textContent = slothObj.era;

document.getElementById("img1").src = slothObj.photo1;
document.getElementById("caption1").textContent = slothObj.desc1;
document.getElementById("caption2").textContent = slothObj.desc2;
document.getElementById("caption3").textContent = slothObj.desc3;
document.getElementById("img2").src = slothObj.photo2;
document.getElementById("img3").src = slothObj.photo3;



var slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  var i;
  var slides = document.getElementsByClassName("mySlides");
  var dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
}