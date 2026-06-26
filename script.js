function generateCertificate() {

let name = document.getElementById("name").value;
let course = document.getElementById("course").value;
let date = document.getElementById("date").value;
let percentage = document.getElementById("percentage").value;

let certId = "CERT-" + Date.now();

// show values in UI
document.getElementById("cname").innerText = name;
document.getElementById("ccourse").innerText = course;
document.getElementById("cdate").innerText = date;
document.getElementById("cpercentage").innerText = percentage;
document.getElementById("cid").innerText = certId;

// 
document.getElementById("qrcode").innerHTML = "";


let qrData = `http://localhost:5500/certificate.html?id=${certId}`;

new QRCode(document.getElementById("qrcode"), {
    text: qrData,
    width: 150,
    height: 150
});

}