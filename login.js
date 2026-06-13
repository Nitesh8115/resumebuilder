const continueBtn = document.getElementById("log-button");
continueBtn.addEventListener("click", ()=>{
    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    // checking boxes are filled or empty
    if(
        name === "" || course === "" || email === "" || phone === ""){
        alert("Please Fill All Details");
        return;
    }
    // for email checking
    if(!email.includes("@") || !email.includes(".com")){
        alert("Enter Valid Email");
        return;
    }
    // phone number
    if(phone.length !== 10 || isNaN(phone)){
        alert("Enter Valid Phone Number");
        return;
    }
    // save user
    localStorage.setItem("userName",name);

    window.location.href =  "index.html";
});