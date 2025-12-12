var screen = document.getElementById("screen");

function btnClick(value){
    screen.value += value;
};
//#endregion
function clearscreen() {
       document.getElementById("screen").value = "";
};

function findresult() {
    var result = eval(screen.value)
    screen.value = result;

};
document.getElementById("color").onclick = function sabith() {
    document.getElementById('screen').style.backgroundColor = "lightgreen";
};