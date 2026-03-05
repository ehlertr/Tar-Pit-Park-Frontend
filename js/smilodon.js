smilodonObj =   {
  "name": "Smilodon",
  "description": "The Smilodon is commonly known as the Saber tooth tiger, although it is not closely related to modern day tigers and cats. This big cat was one of the greatest predators of all time.",
  "diet": "The diet of the Smilodon consisted of whatever it could hunt and kill; this mainly consisted of other megafauna of the Americas. Bison and American camels have been found in the stomachs of well-preserved Smilodon.",
  "size": "The Smilodon weighed from 160kg to 180kg, they were about the size of modern Siberian tigers and were larger than modern day lions.",
  "habitat": "This big cat inhabited the temperate regions of North America, spanning through grasslands, shrubby areas, and pine forests.",
  "era": "This cat lived from the Eocene epoch 56 million years ago through to the Pleistocene epoch 11,700 years ago.",
  "images": [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Smilodon_stranding_up.jpg/640px-Smilodon_stranding_up.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Smilodon_tooth.jpg/2560px-Smilodon_tooth.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Smilodon_and_Canis_dirus.jpg/640px-Smilodon_and_Canis_dirus.jpg"
  ],
  "predators": "There are many saber tooth animals, it just means that they evolved to have long sharp maxillary canines. The saber tooth cat is the most well known of these creatures. They used their teeth to stab and shred their prey.",
  "notable": "Their long teeth were actually fairly fragile. The cat would use the teeth to stab the neck of their prey.",
  "behavior": "The big cats would be attracted to the trapped, noisy megafauna in the tar pits and in their attempt to get an easy meal, end up trapped themselves.",
  "id": 2
}

document.getElementById("smilodon_title").textContent += smilodonObj.name;

document.getElementById("smilodon_intro").textContent = smilodonObj.introText;
document.getElementById("smilodon_diet").textContent = smilodonObj.diet;
document.getElementById("smilodon_size").textContent = smilodonObj.size;
document.getElementById("smilodon_habitat").textContent = smilodonObj.habitat;
document.getElementById("smilodon_era").textContent = smilodonObj.era;

document.getElementById("img1").src = smilodonObj.photo1;
document.getElementById("caption1").textContent = smilodonObj.desc1;
document.getElementById("caption2").textContent = smilodonObj.desc2;
document.getElementById("caption3").textContent = smilodonObj.desc3;
document.getElementById("img2").src = smilodonObj.photo2;
document.getElementById("img3").src = smilodonObj.photo3;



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