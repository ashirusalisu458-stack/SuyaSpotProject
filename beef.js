const items = document.querySelectorAll(".item");
const total = document.getElementById("total");
const submit = document.getElementById("submit")
function calculateTotal() {
    let sum = 0;

    items.forEach(item => {
        if (item.checked) {
            sum += Number(item.value);
        }
    });

    total.innerText = sum;
}

items.forEach(item => {
    item.addEventListener("change", calculateTotal);
});
document.getElementById("orderform").addEventListener("submit",function(e){
	e.preventDefault();
	let
	name=document.getElementById("name");
	
	let
	phone=document.getElementById("phone");
	
	let
	address=document.getElementById("address");
	
	let valid=true;
	
	//Name
	if(name.value.trim()==""){
		name.classList.add("error");
		document.getElementById("nameError").innerHTML="full name is required";
	valid=false;}
	else{
		name.classList.add("error");
	document.getElementById("nameError").innerHTML="";}
	
	//phone
	if(phone.value.trim()==""){
		phone.classList.add("error");
		document.getElementById("phoneError").innerHTML="phone Number is required";
	valid=false;}
	else{
		phone.classList.add("error");
	document.getElementById("phoneError").innerHTML="";}
	
	
	//address
	if(address.value.trim()==""){
		address.classList.add("error");
		document.getElementById("addressError").innerHTML="address is required";
	valid=false;}
	else{
		address.classList.add("error");
	document.getElementById("addressError").innerHTML="";}
	
	if(valid){
		alert("order submitted successfully");
	document.getElementById("orderform").reset();}
});
		
	
	

function showNotification(){
	
	alert("Your order has been placed!");
}