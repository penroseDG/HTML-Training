const userName = document.querySelector(".userName")
const address = document.querySelector(".address")
const password = document.querySelector(".password")
const clear = document.querySelector(".clear")
const sumbit = document.querySelector(".sumbit")
console.log(sumbit);

sumbit.addEventListener("click", (e)=>{
    e.preventDefault()
    
    const input= {
        name: userName.value,
        address: address.value,
        password: password.value
    }

    console.log(input);
    if (input.name == "" && input.address == "" && input.password == "") {
        alert("Please fill in all fields");
    }
    else if (input.name !== "" && input.address == "" && input.password == "") {
        alert("Please enter your password and address");
    }
     else if (input.name == "" && input.password !== "" && input.address == "") {
        alert("Please enter your address  and user name ");
    }
     else if (input.password == "" && input.address !== "" && input.name == "") {
        alert("Please enter your user name and password ");
    }
    else if (input.name === "") {
        alert("Please enter your name");
    }
    else if (input.address === "") {
        alert("Please enter your address");
    }
    else if (input.password === "") {
        alert("Please enter your password");
    }
    else {
        alert(" Welcome " + input.name + " with password " + input.password);
    }
})

clear.addEventListener("click", (e)=>{
    e.preventDefault()
})