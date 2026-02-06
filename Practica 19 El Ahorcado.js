function Juego(){
    alert("Vamos a jugar un juego de adivinanza.");
    alert("Adivina el genero musical");
var genero_musical= ["rock","metal", "pop","salsa","reggaeton"];
respuesta=prompt("Ingresa el genero musical: ")
    for(i in genero_musical){
    if(genero_musical[i] == respuesta.toLowerCase()){
         alert("Felicidades has acertado");
         break; 
    }
     
} 
   if(genero_musical[i] != respuesta.toLowerCase()){
    alert("Vuelve a intentar")
   } 
}

   
