let password1= document.getElementById("column-text1")
let password2= document.getElementById("column-text2")
let password3= document.getElementById("column-text3")
let password4= document.getElementById("column-text4")



let random= ["0","1","2","3","4","5",'6',"7","8","9","<",">", "!", "@", "#","$", "%", "^", "&", "*","(", ")","_","q","w","e","r","t","y","u","i","o","p","a","s","d","f","g","h","j","k","l","z","x","c","v","b","n","m","A","Q","W","E","R","T","Y","U","O","P","A","S","D","F","G","H","J","K","L","Z","X","C","V","B","N","M"]
function GenerateRandom(){
    
    let randomNumber= Math.floor(Math.random()*random.length)
    return randomNumber
}

function randomFunction(){
    let ran=""
    for(i=0; i<11; i++){
        let k= GenerateRandom()
        ran += random[k]
    }
    return ran
}

function Generate(){
    password1.textContent= randomFunction()
    password2.textContent= randomFunction()
    password3.textContent= randomFunction()
    password4.textContent= randomFunction()
}

