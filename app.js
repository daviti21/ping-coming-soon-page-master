document.getElementById('signup').addEventListener('submit', (e) => {
    e.preventDefault()
    let input = document.getElementById('input');
    let inputbox = document.getElementById('inputbox');
     
    let err = document.querySelector('.err-message');
    let emailrgx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(input.value.trim() === '' || !emailrgx.test(input.value)){
        input.style.border = '2px solid #e61919';
        if(!err){
            let err = document.createElement('p');
            err.classList = 'err-message';
            err.textContent = "Please provide a vaild email address";
            inputbox.appendChild(err);
            input.previousSibling(err, input);
 
        }
     
    }else{
        if(err){
            err.remove()
        }
        input.style.border = '2px solid #c6d3f4';
    }
    
});

 
 let resizeTimeout;

window.addEventListener("resize", () => {
  clearTimeout(resizeTimeout);

  resizeTimeout = setTimeout(() => {
    console.log("resize");
  }, 200);
});
 
 

 
 