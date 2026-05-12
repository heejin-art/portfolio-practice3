const revealItems = document.querySelectorAll(".reveal");

function revealAnimation(){

  revealItems.forEach((item)=>{

    const itemTop = item.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if(itemTop < windowHeight * 0.82){
      item.classList.add("on");
    }

  });

}

window.addEventListener("scroll",revealAnimation);
window.addEventListener("load",revealAnimation);