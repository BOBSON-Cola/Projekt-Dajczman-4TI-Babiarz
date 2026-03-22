const display = document.getElementById("display");

function wprowadzenie(input){
    display.value += input;

}

function wyczysc(){
    display.value = "";

}

function oblicz(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error";
    }

}