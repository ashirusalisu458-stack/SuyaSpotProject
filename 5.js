let data={

CSC101:{unit:3,fee:5000},

MTH101:{unit:3,fee:5000},

GST101:{unit:2,fee:5000},

PHY101:{unit:3,fee:5000},

CHM101:{unit:3,fee:5000},

BIO101:{unit:2,fee:5000}

};

function calculate(){

let boxes=document.querySelectorAll("input[type=checkbox]");

let units=0;

let fee=0;

boxes.forEach(function(box){

if(box.checked){

units+=data[box.value].unit;

fee+=data[box.value].unit*data[box.value].fee;

}

});

document.getElementById("output").innerHTML=
"Total Units: "+units+
"<br>Total Fee: ₦"+fee;

}