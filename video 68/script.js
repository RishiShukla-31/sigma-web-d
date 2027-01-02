console.log("Rishi");

// let boxes = document.getElementsByClassName("box");
// console.log(boxes);

// boxes[2].style.backgroundColor="red";


// document.getElementById("redbox").style.backgroundColor="red";


// document.querySelector(".box").style.backgroundColor="green"; // <== inline css using javascript
// console.log(document.querySelectorAll(".box")) //it will return nodelist

document.querySelectorAll(".box").forEach(e=>{
    // console.log(e); //print all elements
    e.style.backgroundColor="green";
}
)
