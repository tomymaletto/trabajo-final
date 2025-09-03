
function iniciarSesion(){
    var usuario = document.getElementById("usuario").value;
    var contraseñaInput = document.getElementById("contraseña");
    var contraseña = contraseñaInput.value;

    if (usuario === "Maletto" && contraseña === "tomy12345") {
        window.location.href = "inicio.html";
    } else {
        contraseñaInput.value = ""; // Borra el campo de contraseña
        alert("Contraseña incorrecta");
    }
}


function calcularPrecio(){
    var precio = 2000000
    var modelo = document.getElementById("modelo").value
    var bateria= parseInt(document.getElementById("bateria").value)
    var estado= document.getElementById("estado").value
    var detalles=document.getElementById("detalles").value 
    var uso=document.getElementById("uso").value


    if (modelo == "iphone11"){
        precio -= 400000
    }else if (modelo=="iphone11pro"){
        precio -= 300000
    }else if(modelo=="iphone13"){
        precio -=300000
    }else if(modelo=="iphone13pro"){
        precio -=250000
    }else if(modelo=="iphone15"){
        precio -=150000
    }else if(modelo == "iphone15pro"){
        precio -= 100000
    }    

    if (bateria ==100){
        precio +=200000
    }else if (bateria ==99){
     
        precio +=190000
    }else if (bateria ==98){
   
        precio +=180000
    }else if (bateria ==97){
    
        precio +=170000
    }else if (bateria ==96){
    
        precio +=160000
    }else if (bateria ==95){
    
        precio +=150000
    }else if (bateria ==94){
     
        precio +=140000
    }else if (bateria ==93){
    
        precio +=130000
    }else if (bateria ==92){

        precio +=120000
    } else if (bateria ==91){
        precio +=110000
    }else if (bateria ==90){
     
        precio +=100000
    }else if (bateria ==89){
    
        precio +=90000
    }

    if (estado=="muybien"){
        precio +=200000
    }else if (estado=="safable"){
        precio +=100000
    }else if (estado=="malestado"){
        precio -=200000
    }

    if (detalles=="notiene"){
        precio +=100000
    }else if (detalles=="tiene"){
        precio -=100000
    }

    if (uso==1){
        precio +=100000
    }else if (uso==2){
        precio +=50000
    }else if (uso==3){
        precio -=50000
    }

    document.getElementById("formulario").style.display = "none"
    document.getElementById("formulario2").style.display = "block"
    document.getElementById("precio").innerHTML = "$" + precio

}