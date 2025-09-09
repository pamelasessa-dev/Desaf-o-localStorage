
document.addEventListener("DOMContentLoaded", function()  {
    
    const input = document.getElementById("inputText");
    const button = document.getElementById("buttonText");
    const clearButton = document.getElementById("clearText");
    const mensaje = document.createElement("p");
    document.body.appendChild(mensaje);

    button.addEventListener("click" , function(){
    const info = input.value.trim();

    if(info){
        localStorage.setItem("informacion" , info);
        input.value = "";

        } else {
            mensaje.textContent = "Por favor ingrese información.";
        }
    });
    
    clearButton.addEventListener("click", function() {
        localStorage.clear();
        mensaje.textContent = "localStorage limpio";
    });

});
