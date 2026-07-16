function hesapla(){

let puan = 0;

if(document.getElementById("q1").value.toLowerCase()=="rec "){
puan +=10;
}

if(document.getElementById("q2").value.toLowerCase()=="futbol"){
puan +=10;
}

if(document.getElementById("q3").value.toLowerCase()=="istanbul"){
puan +=10;
}

if(document.getElementById("q4").value.toLowerCase()=="mavi"){
puan +=10;
}

if(document.getElementById("q5").value.toLowerCase()=="yaz"){
puan +=10;
}

if(document.getElementById("q6").value.toLowerCase()=="köpek"){
puan +=10;
}

if(document.getElementById("q7").value.toLowerCase()=="muzlu süt"){
puan +=10;
}

if(document.getElementById("q8").value.toLowerCase()=="valorant"){
puan +=10;
}

if(document.getElementById("q9").value.toLowerCase()=="karpuz"){
puan +=10;
}

if(document.getElementById("q10").value.toLowerCase()=="triliçe"){
puan +=10;
}

let mesaj = "";

if(puan == 100){

document.body.style.background =
"linear-gradient(pink,white)";

mesaj = `

<h2>100/100 ❤️</h2>

<p>

Sen beni gerçekten çok iyi tanıyorsun.

<br><br>

Bu sadece küçük bir oyun değildi.

<br><br>

Belki bu soruların cevaplarını biliyordun,
ama bilmeni istediğim tek bir şey var.

<br><br>

İyi ki hayatımdasın.

<br><br>

Gülüşün hep yüzünde olsun.

<br><br>

Seni çok seviyorum. ❤️

</p>

`;

}

else if(puan >= 80){

mesaj = puan+"/100 ❤️ Muhteşemsin!";

}

else if(puan >= 50){

mesaj = puan+"/100 ❤️ Beni oldukça iyi tanıyorsun.";

}

else{

mesaj = puan+"/100 ❤️ Biraz daha beni tanıman gerekiyor :)";

}

document.getElementById("sonuc").innerHTML = mesaj;

}