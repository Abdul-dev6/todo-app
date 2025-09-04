let btn=document.querySelector("button");
btn.style.backgroundColor="black";
btn.style.color="white";
btn.style.border="none";
btn.style.padding="5px";
btn.style. borderRadius="3px";
let ul=document.querySelector("ul");
ul.style.padding="4px";
let inp=document.querySelector("input");
inp.addEventListener("keypress",function(e){
    console.log(`this ${this } : event ${e}`);

});

let f=document.querySelector("form");
f.addEventListener("submit",function(event){
    event.preventDefault();
let li=document.createElement("li");
li.classList.add("seq");
li.innerHTML=inp.value;

ul.appendChild(li);
let btn=document.createElement("button");
btn.innerHTML="Delete";
btn.classList.add("mar");
btn.classList.add("del");


li.appendChild(btn);
    let name=this.elements[0];
    alert(`your task is save ${name.value}`);
   name.value="";
   let editbtn=document.createElement("button");
editbtn.classList.add("mar");
editbtn.innerHTML="Edit";
li.appendChild(editbtn);
});


// let delbtn=document.querySelectorAll(".del");
// for (const element of delbtn) {
//     element.addEventListener("click",function(){
//         console.log(`dele butt`);
//         let pa=this.parentElement;
//         pa.remove();
//         });
// };

ul.addEventListener("click",function(event){
    console.log(event.target)
    console.dir(event.target);
  if(event.target.nodeName=="BUTTON"){
    if(event.target.textContent=="Delete"){
    alert(`confirm you delete this task`)
     let r=event.target.parentElement;
     r.remove();
  }
}

    console.log(`button click`);
});
ul.addEventListener("click",function(event){
    console.log(event.target)
    console.dir(event.target);
  if(event.target.nodeName=="BUTTON"){
    if(event.target.textContent=="Edit"){
    alert(`confirm you edit this task`)
    let ed=prompt(`enter the task you edit`);
  let l=event.target.parentElement;
 l.firstChild.nodeValue = ed;    


  }
}

    console.log(`button click`);
});

