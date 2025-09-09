     window.addEventListener("DOMContentLoaded", function() {
    
     const contenedor = document.getElementById("data");
     const infoGuardada = localStorage.getItem("informacion");

     if(infoGuardada){
        contenedor.textContent = infoGuardada;

     } else {
        contenedor.textContent = "No hay información guardada.";

     }
});

