let allTotal=0;
 //Kreiranje totalne cene
let total_value=document.createElement('p');//kreiranje P za totalnu krajnju cenu
document.querySelector('.container').appendChild(total_value);
total_value.className='total-price';


function funkcija(element){
    let price=element.previousElementSibling.innerText;
    price=price.substring(1);//Izbacivanje $
    price=parseInt(price);//Uzimanje number vrednosti
    console.log(price);

    //Disejblovanje i menjanje innerTexta dugmetu
    element.innerText='Pogledano';
    element.setAttribute('disabled', 'true');

    //Dodavanje Delete za brisnaje zeljenje liste
    let dugme_x=document.createElement('p');//Pravimo p za brisanje u DOKUMENTU
    dugme_x.innerText='Delete';//Dajemo vrenost p
    let pozicija=element.closest('.card');//Trszimo poziciju gde ga postavljamo
    pozicija.appendChild(dugme_x);//prikazujemo ga na toj poziciji

    dugme_x.setAttribute('onclick', 'funkcijaBrisanja(this)');
    //Doavanje atributa onclick za pozivanje funkcije


   //racunanje totalne cene
    allTotal+=price;
    total_value.innerText=`Total:$${allTotal}`;


    //Menjanje boje kartice
    let kartica=element.closest('.card');
    kartica.setAttribute('class', 'card bck-green');
}


function funkcijaBrisanja(element){
    //Vraccanje dugmeta da moze da radi
    let dugme=element.previousElementSibling;//prvo selektujemo dugme
    dugme.removeAttribute('disabled');
    dugme.innerText='Gledaj'

    //Uizmamo cenu da znamo koliko trebamo da oduzmeo od totalne cene
    let price=dugme.previousElementSibling.innerText;
    price=price.substring(1);
    price=parseInt(price);
    allTotal-=price;
    
    let totalna_cena=document.querySelector('.total-price');
    totalna_cena.innerText=`Total:$${allTotal}`;

    //Uzimanje card elementa
    let karta=element.closest('.card');
    karta.setAttribute('class', 'card');

    //Sklanjanje Delete opcije
    element.remove();

}