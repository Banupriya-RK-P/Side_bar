const gods_viewer = document.querySelector("#gods_viewer")
const places_viewer = document.querySelector("#places_viewer")
const food_viewer = document.querySelector("#food_viewer")
const actor_viewer = document.querySelector("#actor_viewer")
const cultures_viewer = document.querySelector("#cultures_viewer")
const nature_viewer = document.querySelector("#nature_viewer")
const image_viewer = document.querySelector("#image_viewer")

const images = {
    gods:["images/amman.jpg","images/vinayagar1.jpg","images/karuppu.jpg","images/krishna.jpg",
           "images/perumal1.jpg","images/shivan1.jpg"],
    places:["images/madurai.jpg","images/chennai.jpg","images/Thanjavur.jpg","images/thenkasi.jpg",
           "images/trichy.jpg","images/coiambatore.jpg"],
    foods:["images/poori.jpg","images/idli.jpg","images/dosa.jpg","images/briyani.jpg",
           "images/mutton.jpg","images/parotta.jpg"],
    actors:["images/arjundas.jpg","images/shivakarthi.jpg","images/surya.jpg","images/ashwin.jpg",
           "images/dhuruv.jpg","images/rio.jpg"],
    natures:["images/nature1.jpg","images/nature2.jpg","images/nature3.jpg","images/nature4.jpg",
           "images/nature5.jpg","images/nature6.jpg"],
    cultures:["images/jallikattu.jpg","images/bharatham1.jpg","images/parai.jpg","images/thai.jpg",
           "images/poikaal.jpg","images/devarattam.jpg"]
}



function showImages(category) {
    image_viewer.innerHTML=""
    const gallery = document.createElement("div")
   gallery.classList.add("image_gallery")

   images[category].forEach(img => {

     const card = document.createElement("div");
    card.classList.add("image_card");
    const image = document.createElement("img")
    image.src=img
    const btn = document.createElement("a")
    btn.href=img
    btn.download=""
    btn.innerHTML=`<i class="fa-solid fa-download"></i>`
    btn.classList.add("download_btn")
    card.appendChild(image)
    card.appendChild(btn)
    gallery.appendChild(card)
   });
   image_viewer.appendChild(gallery)
}