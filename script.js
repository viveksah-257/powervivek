// splash

setTimeout(function(){

document.getElementById("splash").style.display="none";

document.getElementById("login").style.display="block";

},3000);


// login

function login(){

let user=document.getElementById("username").value;

let pass=document.getElementById("password").value;

if(user==="vivek" && pass==="1234"){

document.getElementById("login").style.display="none";

document.getElementById("main").style.display="flex";

showSection("dashboard");

loadCharts();

}

else{

document.getElementById("loginMessage").innerText="Wrong Login";

}

}



// show section

function showSection(section){

let sections=document.getElementsByClassName("section");

for(let i=0;i<sections.length;i++){

sections[i].style.display="none";

}

document.getElementById(section).style.display="block";

}



// bill calculator

function calculateBill(){

let units=document.getElementById("units").value;

let bill=units*7;

document.getElementById("result").innerText="Total Bill ₹"+bill;

let table=document.getElementById("history");

let row=table.insertRow();

row.insertCell(0).innerText=units;

row.insertCell(1).innerText="₹"+bill;

}



// payment

function payBill(){

document.getElementById("paymentMsg").innerText="Payment Successful ✔";

}



// charts

function loadCharts(){

new Chart(document.getElementById("usageChart"),{

type:"line",

data:{

labels:["Jan","Feb","Mar","Apr","May","Jun"],

datasets:[{

label:"Units",

data:[120,150,180,160,200,170]

}]

}

});


new Chart(document.getElementById("billChart"),{

type:"bar",

data:{

labels:["Jan","Feb","Mar","Apr","May","Jun"],

datasets:[{

label:"Bill",

data:[800,950,1100,1000,1200,1050]

}]

}

});

}



// prediction

function predictUsage(){

let future=Math.floor(Math.random()*200)+150;

document.getElementById("predictionResult").innerText=

"Estimated next month usage: "+future+" Units";

new Chart(document.getElementById("predictionChart"),{

type:"line",

data:{

labels:["Current","Prediction"],

datasets:[{

label:"Units",

data:[200,future]

}]

}

});

}