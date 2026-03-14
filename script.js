function showPage2(){

document.getElementById("page1").style.display="none"

let page2=document.getElementById("page2")

page2.style.display="flex"

page2.classList.add("fade-in")

document.querySelector(".message").innerHTML=""

typeText()

}

function showPage3(){

document.getElementById("page2").style.display="none"

let page3=document.getElementById("page3")

page3.style.display="flex"

page3.classList.add("fade-in")

}

/* countdown */

var countDownDate=new Date("Mar 15, 2026 18:00:00").getTime()

setInterval(function(){

var now=new Date().getTime()

var distance=countDownDate-now

document.getElementById("d").innerHTML=Math.floor(distance/(1000*60*60*24))

document.getElementById("h").innerHTML=Math.floor((distance%(1000*60*60*24))/(1000*60*60))

document.getElementById("m").innerHTML=Math.floor((distance%(1000*60*60))/(1000*60))

document.getElementById("s").innerHTML=Math.floor((distance%(1000*60))/1000)

},1000)

/* typewriter text */

let text="In the spirit of Ramadan, we warmly invite you to an evening of reflection, gratitude, and togetherness. Join us as we gather around the table to break our fast and celebrate the blessings of community."

let i=0

function typeText(){

if(i<text.length){

document.querySelector(".message").innerHTML+=text.charAt(i)

i++

setTimeout(typeText,40)

}

}