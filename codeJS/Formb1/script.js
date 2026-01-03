const userName = document.querySelector(".username");
const timezone = document.querySelector(".timezone");
const website = document.querySelector(".website");
const phone = document.querySelector(".phone");
const password = document.querySelector(".password");
const close = document.querySelector(".close");
const open = document.querySelector(".open");
const clear = document.querySelector(".clear");
const submit = document.querySelector(".submit");
const abcd = document.querySelector(".abcd") ;
const getErr = (input)=>{
   return input.closest(".field").querySelector(".err") ;
}

const form = document.querySelector(".total") ;

const validate = (input , condition) => {
    const err = getErr(input);
    err.style.display = condition ? "block" : "none"
    return condition; 
}
form.addEventListener( "submit", (e) =>{
    e.preventDefault() ; 

    const nameValue = userName.value.trim(); 
    const timezoneValue = timezone.value.trim(); 
    const websiteValue = website.value.trim(); 
    const phoneValue = phone.value.trim(); 
    const passwordValue = password.value.trim(); 
    
    
    
    abcd.innerHTML = ` 
        <p>Name : ${nameValue}</p>
        <p>Time-zone : ${ timezoneValue} </p>
        <p>Website : ${ websiteValue} </p>
        <p>Phone : ${ phoneValue} </p>
        <p>Password : ${ passwordValue } </p>
    `
});

clear.addEventListener("click"  , (e) => {

    userName.value = "";
    timezone.value = "";
    website.value = "";
    phone.value = "";
    password.value = "";

    abcd.innerHTML = `
        <p>Name :</p>
        <p>Time-zone :</p>
        <p>Website :</p>
        <p>Phone :</p>
        <p>Password :</p>
    `
});





