 let number = document.getElementById("number");
let pinNumber = document.getElementById("pinNumber");
let loginBtn = document.getElementById("loginBtn");
let errorMsg = document.getElementById("errorMsg");

loginBtn.addEventListener("click",()=> {
    let phoneNumber = number.value
    let pin = pinNumber 
   if(phoneNumber == "01711989790" && pin == 1234){
        console.log("info thik ache");
    }
    errorMsg.removeAttribute("hidden")
})