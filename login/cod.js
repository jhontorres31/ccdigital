'use strict';

window.addEventListener('load', ()=>{

const inputPin = document.getElementById('inputPin');
const pin = 1234;


function validar (){
    
    if(parseInt(inputPin.value)===pin){

        window.location.href="../index/index.html"
    }
    else{
        console.log('pin incorrecto');
        
    }
}

inputPin.addEventListener('keydown', (event)=>{
     
    
    if (event.key === 'Enter') {
        
         validar();
    }
    
});

});