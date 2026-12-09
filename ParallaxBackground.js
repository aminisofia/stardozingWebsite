const bg = document.getElementById("body-bg");
const grass = document.getElementById("parallax-grass");
const footer = document.getElementById("footer");

function parallax() {
    const yPos = window.pageYOffset / 6;
    // var yOffset = window.innerWidth / 200;
    
    // console.log(yPos);
    
    if (bg) bg.style.backgroundPosition = "0 " + yPos + "px";
    else console.log("bg not defined");
    setGrassHeight();
    requestAnimationFrame(parallax);
}

requestAnimationFrame(parallax);

function setGrassHeight() {
    const backgroundHeight = window.innerWidth * 1.3; // aspect ratio of background image
    const yOffset = window.innerWidth * 0.5;
    const parallaxOffset = window.pageYOffset / 9;
    
    const footerHeight = footer.getBoundingClientRect().top + window.pageYOffset;
    const grassHeight = grass.getBoundingClientRect().height;
    const maxHeight = footerHeight - grassHeight;
    const totalHeight = Math.min(backgroundHeight - yOffset + parallaxOffset, maxHeight);
    
    
    grass.style.top = totalHeight + "px";
}


