const carrossel = document.getElementById('carrossel');

function slide1(){
    img_carrossel.src = "imagens/img1.jpg";
    setTimeout("slide2()", 1000);
}

function slide2(){
    img_carrossel.src = "imagens/img2.webp";
    setTimeout("slide3()", 1000);
}

function slide3(){
    img_carrossel.src = "imagens/img3.webp";
    setTimeout("slide1()", 1000);
}
slide1();