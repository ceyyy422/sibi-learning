

const form =
document.getElementById(
"feedbackForm"
);

form.addEventListener(
"submit",

function(e){

e.preventDefault();

alert(
"💗 Terima kasih atas feedbacknya!"
);

form.reset();

});

const startBtn =
document.getElementById("startBtn");

const video =
document.getElementById("video");

const status =
document.getElementById("status");

const canvas =
document.getElementById("canvas");

const ctx =
canvas.getContext("2d");

const result =
document.getElementById("result");
const aiBadge =
document.getElementById("aiBadge");

const statusBox =
document.querySelector(".status-box");

const targetSelect =
document.getElementById("targetSelect");

const modeSelect =
document.getElementById("modeSelect");

modeSelect.addEventListener(
"change",

()=>{

targetSelect.innerHTML="";

if(modeSelect.value==="huruf"){

const huruf=[
"A","B","C","D",
"E","F","G","H",
"I","K","L","M"
];

huruf.forEach(item=>{

targetSelect.innerHTML +=
`<option>${item}</option>`;

});

}

else{

const angka=[
"0","1","2",
"3","4","5"
];

angka.forEach(item=>{

targetSelect.innerHTML +=
`<option>${item}</option>`;

});

}

});

const hands =
new Hands({

locateFile:(file)=>{

return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;

}

});

hands.setOptions({

maxNumHands:1,
modelComplexity:1,
minDetectionConfidence:0.5,
minTrackingConfidence:0.5

});

hands.onResults(onResults);

function onResults(results)
{

ctx.save();

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

ctx.drawImage(
results.image,
0,
0,
canvas.width,
canvas.height
);

if(results.multiHandLandmarks){

for(const landmarks of results.multiHandLandmarks){

drawConnectors(
ctx,
landmarks,
HAND_CONNECTIONS
);

drawLandmarks(
ctx,
landmarks
);

const thumbTip = landmarks[4];
const indexTip = landmarks[8];
const middleTip = landmarks[12];
const ringTip = landmarks[16];
const pinkyTip = landmarks[20];


const thumbUp =
thumbTip.y < landmarks[3].y;

const indexUp =
indexTip.y < landmarks[6].y;

const middleUp =
middleTip.y < landmarks[10].y;

const ringUp =
ringTip.y < landmarks[14].y;

const pinkyUp =
pinkyTip.y < landmarks[18].y;


const thumbFolded =
thumbTip.y > landmarks[3].y;

const indexFolded =
indexTip.y > landmarks[6].y;

const middleFolded =
middleTip.y > landmarks[10].y;

const ringFolded =
ringTip.y > landmarks[14].y;

const pinkyFolded =
pinkyTip.y > landmarks[18].y;


let detectedLetter ="";

const mode =
modeSelect.value;

if(mode==="huruf"){
// ===== A =====

if(

indexFolded &&
middleFolded &&
ringFolded &&
pinkyFolded

){

detectedLetter = "A";

}


// ===== C =====

else if(

indexUp &&
middleUp &&
ringUp &&
pinkyUp &&

Math.abs(
thumbTip.x -
indexTip.x
)>0.15

&&

Math.abs(
thumbTip.y -
indexTip.y
)<0.15

&&

thumbTip.x <
indexTip.x

){

detectedLetter="C";

}

// ===== B =====

else if(

indexUp &&
middleUp &&
ringUp &&
pinkyUp

){

detectedLetter = "B";

}



// ===== D =====

else if(

indexUp &&
middleFolded &&
ringFolded &&
pinkyFolded

){

detectedLetter = "D";

}

// ===== ===== //
else if(

thumbFolded &&
indexFolded &&
middleFolded &&
ringFolded &&
pinkyFolded

){

detectedLetter="E";

}

// ===== F =====

else if(

indexFolded &&
middleUp &&
ringUp &&
pinkyUp

){

detectedLetter="F";

}


// ===== G =====

else if(

thumbUp &&
indexUp &&
middleFolded &&
ringFolded &&
pinkyFolded

){

detectedLetter="G";

}

// ===== H =====

else if(

indexUp &&
middleUp &&
ringFolded &&
pinkyFolded

){

detectedLetter="H";

}

// ===== I ===== //

else if(

pinkyUp &&
indexFolded &&
middleFolded &&
ringFolded

){

detectedLetter="I";

}

// ===== K =====

else if(

thumbUp &&
indexUp &&
middleUp &&
ringFolded &&
pinkyFolded

){

detectedLetter="K";

}

// ===== L ===== //
else if(

thumbUp &&
indexUp &&
middleFolded &&
ringFolded &&
pinkyFolded

){

detectedLetter="L";

}

// ===== M =====

else if(

thumbFolded &&
indexFolded &&
middleFolded &&
ringFolded &&
!pinkyFolded

){

detectedLetter="M";

}
}

else if(mode==="angka"){

// ===== 0 =====

if(

thumbFolded &&
indexFolded &&
middleFolded &&
ringFolded &&
pinkyFolded

){

detectedLetter="0";

}

// ===== 1 =====

else if(

indexUp &&
middleFolded &&
ringFolded &&
pinkyFolded

){

detectedLetter="1";

}

// ===== 2 =====

else if(

indexUp &&
middleUp &&
ringFolded &&
pinkyFolded

){

detectedLetter="2";

}

// ===== 3 =====

else if(

indexUp &&
middleUp &&
ringUp &&
pinkyFolded

){

detectedLetter="3";

}

// ===== 4 =====

else if(

indexUp &&
middleUp &&
ringUp &&
pinkyUp &&
thumbFolded

){

detectedLetter="4";

}

// ===== 5 =====

else if(

thumbUp &&
indexUp &&
middleUp &&
ringUp &&
pinkyUp

){

detectedLetter="5";

}

}
// ===== TARGET CHECK =====

const target =
targetSelect.value;

if(detectedLetter===""){

statusBox.className =
"status-box wrong";

result.textContent =
"❌ Tidak dikenali";

}

else if(
detectedLetter===target
){

statusBox.className =
"status-box correct";

result.textContent =
`✅ BENAR!

Huruf ${target}

Great Job ✨`;

}

else{

statusBox.className =
"status-box wrong";

result.textContent =
`❌ Coba Lagi!

Target : ${target}

Terdeteksi : ${detectedLetter}`;

}



ctx.restore();

}
}
}
startBtn.addEventListener(
"click",
async ()=>{

try{

const stream =
await navigator.mediaDevices
.getUserMedia({

video:true

});

video.srcObject = stream;

status.textContent =
"Kamera aktif ✨";

aiBadge.textContent =
"🟢 AI ACTIVE";

aiBadge.classList.add(
"active"
);

video.onloadedmetadata = ()=>{

canvas.width =
video.videoWidth;

canvas.height =
video.videoHeight;

const camera =
new Camera(

video,

{

onFrame: async ()=>{

await hands.send({

image:video

});

},

width:640,
height:480

}

);

camera.start();

};

}

catch(error){

console.error(error);

status.textContent =
"Gagal membuka kamera.";

}

});

window.addEventListener(
"load",

()=>{

setTimeout(()=>{

document
.getElementById(
"loading-screen"
)

.style.opacity="0";

setTimeout(()=>{

document
.getElementById(
"loading-screen"
)

.style.display="none";

},800);

},3000);

});


/* =========================
   NAVBAR ACTIVE + SCROLL
========================= */

const navLinks =
document.querySelectorAll(
'.nav-links a'
);

const sections =
document.querySelectorAll(
'section[id]'
);

/* CLICK NAVBAR */

navLinks.forEach(link=>{

link.addEventListener(

'click',

function(){

navLinks.forEach(
nav=>
nav.classList.remove(
'active'
)
);

this.classList.add(
'active'
);

}

);

});

/* ACTIVE SAAT SCROLL */

window.addEventListener(

'scroll',

()=>{

let currentSection='';

sections.forEach(
section=>{

const sectionTop =
section.offsetTop-140;

const sectionHeight =
section.offsetHeight;

if(

window.scrollY>=
sectionTop

&&

window.scrollY<
sectionTop+
sectionHeight

){

currentSection=
section.getAttribute(
'id'
);

}

});

navLinks.forEach(
link=>{

link.classList.remove(
'active'
);

if(

link.getAttribute(
'href'
)==='#'+
currentSection

){

link.classList.add(
'active'
);

}

});

}

);

// ===== CURSOR SAKURA + SPARKLE =====

document.addEventListener(
'mousemove',

function(e){

    const effect=
    document.createElement(
    'span'
    );

    effect.className=
    'cursor-effect';

    effect.textContent=
    Math.random()>0.5
    ?'🌸'
    :'✨';

    effect.style.left=
    e.clientX+'px';

    effect.style.top=
    e.clientY+'px';

    document.body.appendChild(
    effect
    );

    setTimeout(()=>{

        effect.remove();

    },500);

});