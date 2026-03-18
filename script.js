//your JS code here. If required.


const status=document.createElement("p");
header.id="status";
status.textContent="Enter the Metaverse";

const button=document.createElement("button");
button.id="enterBtn";
button.textContent="Enter";

button.addEventListener("click",()=>{
  status.textContent="Entered the Metaverse";
});


document.body.appendChild(status);
document.body.appendchild(button);