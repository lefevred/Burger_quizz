var save = {};
save.mayo = 0;
save.ketchup = 0;
save.moutarde = 0;
save.aioli = 0;
save.diapo = 0;
var data = [];

init();

function init(){
	document.getElementById('fileInput').addEventListener('change', handleFileSelect, false);
}

function handleFileSelect(event){
	const reader = new FileReader()
	reader.onload = handleFileLoad;
	reader.readAsText(event.target.files[0])
}

function handleFileLoad(event){
	var csv = event.target.result;
	var lines = csv.split("\n");
	var result = [];
	for(var i=0;i<lines.length;i++){
		result.push(lines[i].split(";"));
	}
	data = result;
	if (typeof(Storage) !== "undefined") {
		localStorage.setItem('data', JSON.stringify(data));
	}
	save.diapo = 0;
	savevars();
	diapo();
}

var data = [
	["V", "generique"],
	["V", "nuggets", "description"],
	["N", "Question Nuggets ?", "Réponse A", "Réponse B", "Réponse C", "Réponse D"],
	["V", "sel-ou-poivre", "description"],
	["S", "Question Sel ou Poivre ?", "Proposition"],
	["V", "menus"],
	["L", "Menu 1 : Titre", "Menu 2 : Titre", "Menu 3 : Titre", "Menu 4 : titre", "Menu 5 : Titre"],
	["M", "Menu 1 : Titre", "Description"],
	["M", "Titre du menu", "Question ?"],
	["V", "addition"],
	["A", "Titre de l'addition", "Proposition"],
	["V", "burger-mort"],
	["B", "Question"]
];

if (typeof(Storage) !== "undefined") {
	if(localStorage.save != undefined){
		save = JSON.parse(localStorage.getItem('save'));
	}
	if(localStorage.data != undefined){
		data = JSON.parse(localStorage.getItem('data'));
	}
	refresh();
	diapo();
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function savevars(){
	if (typeof(Storage) !== "undefined") {
		localStorage.setItem('save', JSON.stringify(save));
	}
}

function reset(){
	save.mayo = 0;
	save.ketchup = 0;
	save.moutarde = 0;
	save.aioli = 0;
	save.diapo = 0;
	savevars();
	refresh();
	diapo();
}

function refresh(){
	if(save.mayo < 10){
		txtmayo = "0" + save.mayo;
	} else {
		txtmayo = save.mayo;
	}
	document.getElementById("score-mayo").src = "img/score-" + txtmayo + ".jpg";
	document.getElementById("txt-mayo").innerHTML = txtmayo;
	if(save.ketchup < 10){
		txtketchup = "0" + save.ketchup;
	} else {
		txtketchup = save.ketchup;
	}
	document.getElementById("score-ketchup").src = "img/score-" + txtketchup + ".jpg";
	document.getElementById("txt-ketchup").innerHTML = txtketchup;
	if(save.moutarde < 10){
		txtmoutarde = "0" + save.moutarde;
	} else {
		txtmoutarde = save.moutarde;
	}
	document.getElementById("score-moutarde").src = "img/score-" + txtmoutarde + ".jpg";
	document.getElementById("txt-moutarde").innerHTML = txtmoutarde;
	if(save.aioli < 10){
		txtaioli = "0" + save.aioli;
	} else {
		txtaioli = save.aioli;
	}
	document.getElementById("score-aioli").src = "img/score-" + txtaioli + ".jpg";
	document.getElementById("txt-aioli").innerHTML = txtaioli;
}

async function diapo(){
	var i = save.diapo;
	var delai = 3;
	document.getElementById("video-frame").style.display = "none";
	document.getElementById("video-texte").style.display = "none";
	document.getElementById("reponse").style.display = "none";
	document.getElementById("reponses").style.display = "none";
	document.getElementById("image").style.display = "none";
	document.getElementById("menus").style.display = "none";
	document.getElementById("generique").pause();
	document.getElementById("generique").src = "";
	document.getElementById("menus").innerHTML = "";
	document.getElementById("img").src = "";
	if(data[i][0] == "V"){
		document.getElementById("generique").src = "videos/" + data[i][1] + ".mp4";
		document.getElementById("video-frame").style.display = "block";
		document.getElementById("video-texte").innerHTML = "<i>" + data[i][2] + "</i>";
		document.getElementById("video-texte").style.display = "block";
	} else if(data[i][0] == "N"){
		document.getElementById("title").innerHTML = "NUGGETS";
		document.getElementById("reponses").style.display = "block";
		document.getElementById("reponseA").innerHTML = "";
		document.getElementById("reponseB").innerHTML = "";
		document.getElementById("reponseC").innerHTML = "";
		document.getElementById("reponseD").innerHTML = "";
		document.getElementById("question").innerHTML = data[i][1];
		await sleep(delai * 1000);
		document.getElementById("reponseA").innerHTML = data[i][2];
		await sleep(delai * 1000);
		document.getElementById("reponseB").innerHTML = data[i][3];
		await sleep(delai * 1000);
		document.getElementById("reponseC").innerHTML = data[i][4];
		await sleep(delai * 1000);
		document.getElementById("reponseD").innerHTML = data[i][5];
	} else if(data[i][0] == "S"){
		document.getElementById("title").innerHTML = "SEL OU POIVRE";
		document.getElementById("question").innerHTML = data[i][1];
		document.getElementById("reponse").innerHTML = data[i][2];
		document.getElementById("reponse").style.display = "block";
	} else if(data[i][0] == "I"){
		document.getElementById("title").innerHTML = data[i][1];
		document.getElementById("question").innerHTML = data[i][2];
		document.getElementById("img").src = data[i][3];
		document.getElementById("image").style.display = "block";
	} else if(data[i][0] == "M"){
		document.getElementById("title").innerHTML = "MENUS";
		document.getElementById("question").innerHTML = data[i][1];
		document.getElementById("reponse").innerHTML = data[i][2];
		document.getElementById("reponse").style.display = "block";
		document.getElementById("question").innerHTML = data[i][1];
		document.getElementById("reponse").innerHTML = data[i][2];
	} else if(data[i][0] == "A"){
		document.getElementById("title").innerHTML = "ADDITION";
		document.getElementById("question").innerHTML = data[i][1];
		document.getElementById("reponse").innerHTML = "";
		document.getElementById("reponse").style.display = "block";
		await sleep(1500);
		document.getElementById("reponse").innerHTML = data[i][2];
		await sleep(4 * 1000);
		document.getElementById("reponse").innerHTML += " <i>" + data[i][3] + "</i>";
	} else if(data[i][0] == "B"){
		document.getElementById("title").innerHTML = "BURGER DE LA MORT";
		document.getElementById("question").innerHTML = data[i][1];
	} else if(data[i][0] == "L"){
		document.getElementById("title").innerHTML = "MENUS";
		document.getElementById("question").innerHTML = "Aujourd'hui, le chef propose :";
		document.getElementById("menus").innerHTML = "";
		document.getElementById("menus").style.display = "block";
		document.getElementById("menus").innerHTML = "<li>" + data[i][1] + "</li>";
		await sleep(2 * 1000);
		document.getElementById("menus").innerHTML += "<li>" + data[i][2] + "</li>";
		await sleep(2 * 1000);
		document.getElementById("menus").innerHTML += "<li>" + data[i][3] + "</li>";
		await sleep(2 * 1000);
		document.getElementById("menus").innerHTML += "<li>" + data[i][4] + "</li>";
		await sleep(2 * 1000);
		document.getElementById("menus").innerHTML += "<li>" + data[i][5] + "</li>";
	}
}

function addmayo(){
	if(save.mayo < 25){
		save.mayo++;
		if(save.mayo < 10){
			txtmayo = "0" + save.mayo;
		} else {
			txtmayo = save.mayo;
		}
		document.getElementById("score-mayo").src = "img/score-" + txtmayo + ".jpg";
		document.getElementById("txt-mayo").innerHTML = txtmayo;
		savevars();
	}
}

function submayo(){
	if(save.mayo > 0){
		save.mayo--;
		if(save.mayo < 10){
			txtmayo = "0" + save.mayo;
		} else {
			txtmayo = save.mayo;
		}
		document.getElementById("score-mayo").src = "img/score-" + txtmayo + ".jpg";
		document.getElementById("txt-mayo").innerHTML = txtmayo;
		savevars();
	}
}

function addketchup(){
	if(save.ketchup < 25){
		save.ketchup++;
		if(save.ketchup < 10){
			txtketchup = "0" + save.ketchup;
		} else {
			txtketchup = save.ketchup;
		}
		document.getElementById("score-ketchup").src = "img/score-" + txtketchup + ".jpg";
		document.getElementById("txt-ketchup").innerHTML = txtketchup;
		savevars();
	}
}

function subketchup(){
	if(save.ketchup > 0){
		save.ketchup--;
		if(save.ketchup < 10){
			txtketchup = "0" + save.ketchup;
		} else {
			txtketchup = save.ketchup;
		}
		document.getElementById("score-ketchup").src = "img/score-" + txtketchup + ".jpg";
		document.getElementById("txt-ketchup").innerHTML = txtketchup;
		savevars();
	}
}

function addmoutarde(){
	if(save.moutarde < 25){
		save.moutarde++;
		if(save.moutarde < 10){
			txtmoutarde = "0" + save.moutarde;
		} else {
			txtmoutarde = save.moutarde;
		}
		document.getElementById("score-moutarde").src = "img/score-" + txtmoutarde + ".jpg";
		document.getElementById("txt-moutarde").innerHTML = txtmoutarde;
		savevars();
	}
}

function submoutarde(){
	if(save.moutarde > 0){
		save.moutarde--;
		if(save.moutarde < 10){
			txtmoutarde = "0" + save.moutarde;
		} else {
			txtmoutarde = save.moutarde;
		}
		document.getElementById("score-moutarde").src = "img/score-" + txtmoutarde + ".jpg";
		document.getElementById("txt-moutarde").innerHTML = txtmoutarde;
		savevars();
	}
}

function addaioli(){
	if(save.aioli < 25){
		save.aioli++;
		if(save.aioli < 10){
			txtaioli = "0" + save.aioli;
		} else {
			txtaioli = save.aioli;
		}
		document.getElementById("score-aioli").src = "img/score-" + txtaioli + ".jpg";
		document.getElementById("txt-aioli").innerHTML = txtaioli;
		savevars();
	}
}

function subaioli(){
	if(save.aioli > 0){
		save.aioli--;
		if(save.aioli < 10){
			txtaioli = "0" + save.aioli;
		} else {
			txtaioli = save.aioli;
		}
		document.getElementById("score-aioli").src = "img/score-" + txtaioli + ".jpg";
		document.getElementById("txt-aioli").innerHTML = txtaioli;
		savevars();
	}
}

function prevdiapo(){
	if(save.diapo > 0){
		save.diapo--;
		savevars();
		diapo();
	}
}

function nextdiapo(){
	if(save.diapo < data.length-1){
		save.diapo++;
		savevars();
		diapo();
	}
}

function gohelp(){
	window.open("help.html");
}

document.body.addEventListener('keyup',  function(event){
	event.preventDefault();
	if(event.keyCode == 82){ //R
		if(confirm("Etes-vous certain de vouloir tout réinitialiser ?")){
			reset();
		}
	} else if(event.keyCode == 72){ //H
		gohelp();
	} else if(event.keyCode == 76){ //L
		submayo();
	} else if(event.keyCode == 77){ //M
		addmayo();
	} else if(event.keyCode == 74){ //J
		subketchup();
	} else if(event.keyCode == 75){ //K
		addketchup();
	} else if(event.keyCode == 80){ //P
		addmoutarde();
	} else if(event.keyCode == 79){ //O
		submoutarde();
	} else if(event.keyCode == 73){ //I
		addaioli();
	} else if(event.keyCode == 85){ //U
		subaioli();
	} else if(event.keyCode == 39){ //FlecheDroite
		nextdiapo();
	} else if(event.keyCode == 37){ //FlecheGauche
		prevdiapo();
	} else if(event.keyCode == 27){ //esc 
		save.diapo=0; // generique début
		savevars();
		diapo();
	} else if(event.keyCode == 49){ //1 
		save.diapo=1; // nuggets
		savevars();
		diapo();
	} else if(event.keyCode == 50){ //2
		save.diapo=16; // sel poivre 1ere serie
		savevars();
		diapo();
	} else if(event.keyCode == 51){ //3 
		save.diapo=25; // sel poivre 2e serie
		savevars();
		diapo();
	} else if(event.keyCode == 52){ //4 
		save.diapo=32;  // les menus
		savevars();
		diapo();
	} else if(event.keyCode == 53){ //5
		save.diapo=40; // menu2
		savevars();
		diapo();
	} else if(event.keyCode == 54){ //6
		save.diapo=46; // menu 3
		savevars();
		diapo();
	} else if(event.keyCode == 55){ //7
		save.diapo=52; // menu 4
		savevars();
		diapo();
	} else if(event.keyCode == 56){ //8
		save.diapo=58; // menu 5
		savevars();
		diapo();
	} else if(event.keyCode == 57){ //9
		save.diapo=64; // additions
		savevars();
		diapo();
	} else if(event.keyCode == 48){ //0
		save.diapo=100; // burger de la mort
		savevars();
		diapo();
	} else if(event.keyCode == 80){ //P
		document.getElementById("generique").currentTime = 0;
		document.getElementById("generique").play();
	} else if(event.keyCode == 70){ //F
		document.getElementById('fileInput').click();
	}
});
