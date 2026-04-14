const inc=document.getElementById("inc");
const dec=document.getElementById("dec");
const res=document.getElementById("res");
let show=document.getElementById("num");

let n=0;
dec.addEventListener('click', function dec(){

  n--;
  show.innerText=n;
})

inc.addEventListener('click', function inc(){
  n++;
  show.innerText=n;
})


res.addEventListener('click', function inc(){
  show.innerText=0;
})



