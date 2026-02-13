'use strict';

window.addEventListener('load',()=>{


    const regresar = document.getElementById('botonRegresar');
    const generar = document.getElementById('botonGenerar');
    const cajaPrincipal = document.getElementById('cajaPrincipal');

    function enviarMensaje(){

        const mensaje = document.createElement('div');
        mensaje.innerHTML='<p style="color:red; text-align:center;font-weight: bold;"> Su RCN sera enviado al Correo</p>';
        cajaPrincipal.appendChild(mensaje);
    }

    generar.addEventListener('click',(event)=>{
        event.preventDefault();
        enviarMensaje();
    });

    regresar.addEventListener('click', ()=>{

        window.location.href='../mas/mas.html';
    });

});