'use strict';

window.addEventListener('load',()=>{
    

    const botonContraloria = document.getElementById('botonContraloria');
    const botonProcuraduria = document.getElementById('botonProcuraduria');
    const botonPolicia  = document.getElementById('botonPolicia');

    const parrafo = document.getElementById('parrafo');
    const parrafo1 = document.getElementById('parrafo1');
    const parrafo2 = document.getElementById('parrafo2');

    function generarPdfContraloria(){

        const element = parrafo.innerHTML;
  
  html2pdf()
    .from(element)
    .save('mi-documento.pdf');
    }

    function generarPdfProcuraduria(){

        const element = parrafo1.innerHTML;
  
  html2pdf()
    .from(element)
    .save('mi-documento.pdf');
    }

    function generarPdfPolicia(){

        const element = parrafo2.innerHTML;
  
  html2pdf()
    .from(element)
    .save('mi-documento.pdf');
    }


    botonContraloria.addEventListener('click',(event)=>{

    event.preventDefault();
        
    generarPdfContraloria();

});

botonProcuraduria.addEventListener('click',(event)=>{

    event.preventDefault();
        
    generarPdfProcuraduria();

});

botonPolicia.addEventListener('click',(event)=>{

    event.preventDefault();
        
    generarPdfPolicia();

});






});


