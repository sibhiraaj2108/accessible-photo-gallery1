function upDate(previewPic){

    console.log("Image hovered or focused");

    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage =
    "url('" + previewPic.src + "')";

    imageDiv.innerHTML = previewPic.alt;
}

function unDo(){

    console.log("Mouse left or focus removed");

    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('')";

    imageDiv.innerHTML =
    "Hover over an image below to display here.";
}

function addTabIndex(){

    console.log("Adding tabindex");

    let images =
    document.querySelectorAll(".preview");

    for(let i = 0; i < images.length; i++){

        images[i].setAttribute("tabindex","0");
    }
}