// document.querySelector("#red").onclick = function(){
//     document.querySelector("#demo").style.color = "red";
// }

// document.querySelector("#blue").onclick = function(){
//     document.querySelector("#demo").style.color = "blue";
// }
// document.querySelector("#yellow").onclick = function(){
//     document.querySelector("#demo").style.color = "yellow";
// }

document.querySelectorAll("button").forEach(function (button) {
    button.onclick = function (event) {
        document.querySelector("#demo").style.color = event.target.id;
    }
})




document.querySelectorAll(".mouse").forEach(function (sayed) {

    sayed.onclick = function () {
        document.querySelector("#demo").style.color = sayed.dataset.color;
        document.querySelector("#demo").style.textAlign = sayed.dataset.align;
    }
});



var result = document.querySelector("#result");
result.addEventListener("click", function (e) {
    if (e.target.tagName === "BUTTON") {
        e.target.parentElement.remove();
        setTask(); // update storage after delete
    }
});
document.querySelector("#form-valid").addEventListener("submit", function (event) {
    var works = document.querySelector("#task").value;
    event.preventDefault();
    if (works == "") {
        alert("enter a value");
    } else {

        var myLi = document.createElement("li");
        var btn = document.createElement("button");
        btn.innerHTML = "&times;";
        myLi.innerHTML = works;
        result.appendChild(myLi);
        myLi.appendChild(btn);
    }

    document.querySelector("#task").value = "";
    setTask();
})

function setTask() {
    localStorage.setItem("tasks", (result.innerHTML));
}
function getTask() {
    result.innerHTML = (localStorage.getItem("tasks"));
}
getTask();


