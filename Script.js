const giftBtn = document.getElementById("giftBtn");
const card = document.querySelector(".card");

const giftScreen = document.getElementById("giftScreen");
const giftBox = document.querySelector(".gift-box");

const typingText = document.getElementById("typingText");

const message = "Happy Birthday Anushka ❤️";

const continueBtn = document.getElementById("continueBtn");

const birthdayScreen = document.getElementById("birthdayScreen");

const letterScreen = document.getElementById("letterScreen");

const letterText = document.getElementById("letterText");
const memoryScreen = document.getElementById("memoryScreen");

const memoryImage = document.getElementById("memoryImage");

const memoryNextBtn = document.getElementById("memoryNextBtn");

const finalScreen = document.getElementById("finalScreen");
const finalText = document.getElementById("finalText");

giftBtn.addEventListener("click", () => {

    card.style.display = "none";

    giftScreen.style.display = "flex";

});

giftBox.addEventListener("click", () => {

    giftScreen.style.display = "none";

    birthdayScreen.style.display = "flex";

    typeText();

});

function typeText(){

    let i = 0;

    typingText.innerHTML = "";

    const typing = setInterval(() => {

        if(i < message.length){

            typingText.innerHTML += message.charAt(i);

            i++;

        }else{

            clearInterval(typing);

        }

    },80);

}

continueBtn.addEventListener("click", () => {

    birthdayScreen.style.display = "none";

    letterScreen.style.display = "flex";

    typeLetter();

});

const letterMessage = `Dear Anushka ❤️

~ I never imagined that someone could become so special to me.🌷

Every conversation with you became a memory.
Every smile of yours became my happiness.✨

No matter how many miles separate us,
my heart always finds its way to you.~

𓆩Happy Birthday 🌸𓆪`;

const finalMessage = `You are the best thing that happened to me ✨

Thank you for existing in my life 🌸💗

I love you so much ♡`;

function typeLetter(){

    let i = 0;

    letterText.innerHTML = "";

    const typing = setInterval(() => {

        if(i < letterMessage.length){

            letterText.innerHTML += letterMessage.charAt(i);

            i++;

        }else{

            clearInterval(typing);

        }

    },35);

}

const nextBtn = document.getElementById("nextBtn");

nextBtn.addEventListener("click", () => {

    letterScreen.style.display = "none";

    memoryScreen.style.display = "flex";

});

const images = [
"images/pic1.jpg",
"images/pic2.jpg",
"images/pic3.jpg",
"images/pic4.jpg",
"images/pic5.jpg"
];

let currentImage = 0;

memoryNextBtn.addEventListener("click", () => {

memoryImage.style.opacity = "0";

setTimeout(() => {

currentImage++;

if(currentImage < images.length){

memoryImage.src = images[currentImage];

memoryImage.style.opacity = "1";

}else{

//alert("Final Surprise ✨");

memoryScreen.style.display = "none";

finalScreen.style.display = "flex";

typeFinal();
//startConfetti();

if(!window.heartInterval){

window.heartInterval = setInterval(createHeart,350);

} 
}

},800);

});

const hearts = document.getElementById("hearts");

function createHeart(){

const heart = document.createElement("div");

heart.className = "heart";

heart.innerHTML = "💖";

heart.style.left = Math.random()*100 + "vw";

heart.style.fontSize = (18 + Math.random()*20) + "px";

heart.style.animationDuration = (5 + Math.random()*3) + "s";

hearts.appendChild(heart);

setTimeout(() => {

heart.remove();

},8000);

}

function typeFinal(){

let i = 0;

finalText.innerHTML = "";

const typing = setInterval(() => {

if(i < finalMessage.length){

if(finalMessage.charAt(i) === "\n"){

finalText.innerHTML += "<br>";

}else{

finalText.innerHTML += finalMessage.charAt(i);

}

i++;

}else{

clearInterval(typing);

}

},40);

}
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];

function startConfetti(){

confetti = [];

const colors = [
"#ff4fd8",
"#ffd700",
"#7b5cff",
"#00e5ff",
"#ffffff",
"#ff6b6b"
];

for(let i=0;i<180;i++){

confetti.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height-canvas.height,

r:Math.random()*6+4,

d:Math.random()*180,

color:colors[Math.floor(Math.random()*colors.length)],

tilt:Math.random()*10-10,

tiltAngle:0,

speed:Math.random()*4+3

});

}

animateConfetti();

}

function animateConfetti(){

ctx.clearRect(0,0,canvas.width,canvas.height);

confetti.forEach((c)=>{

ctx.beginPath();

ctx.fillStyle=c.color;

ctx.fillRect(c.x,c.y,c.r,c.r);

ctx.closePath();

c.y+=c.speed;

c.x+=Math.sin(c.d);

});

confetti=confetti.filter(c=>c.y<canvas.height+20);

if(confetti.length>0){

requestAnimationFrame(animateConfetti);

}

}