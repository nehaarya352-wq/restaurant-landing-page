document.getElementById("bookingForm").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;

if(name === "" || email === ""){
    document.getElementById("message").innerText = "Please fill all fields";
}
else{
    document.getElementById("message").innerText = "Table booked successfully!";
}

});