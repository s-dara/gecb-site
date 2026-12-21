const gtoolbar=document.querySelectorAll(".gtoolbar  button");
const  ggrid =document.querySelectorAll(".ggrid  .ggallerytile");

// console.log(gtoolbar, ggrid );

const filtercards =e=>{
    document.querySelector(".active").classList.remove("active");
    e.target.classList.add("active");
     

     ggrid.forEach(ggallerytile => {

          ggallerytile.classList.add("hide");
        
          if(ggallerytile.dataset.name === e.target.dataset.name || e.target.dataset.name === "all"){
            ggallerytile.classList.remove("hide");
          }

 });
};



gtoolbar.forEach(button=>button.addEventListener("click",filtercards));



// <------------crousal--------------------->

// "use strict";

// let next = document.querySelector(".next");
// let prev = document.querySelector(".prev");

// next.addEventListener("click", function () {
//   let items = document.querySelectorAll(".item");
//   document.querySelector(".slide").appendChild(items[0]);
// });

// prev.addEventListener("click", function () {
//   let items = document.querySelectorAll(".item");
//   document.querySelector(".slide").prepend(items[items.length - 1]);
// });