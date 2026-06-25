let fixed_count = document.querySelector('.active-rating');
let temp_count = document.querySelector('.hover-rating');
let stars = document.querySelectorAll('.star');


stars.forEach((star,idx)=>{
    star.addEventListener("click",()=>{
        fixed_count.innerHTML = `rate :- ${star.dataset.rating}`
        for(let i = 0; i < star.dataset.rating; i++){
            stars[i].classList.add('temp')
        }
    })
})

stars.forEach((star,idx)=>{
    star.addEventListener("mouseover", ()=>{
        temp_count.innerHTML = `rate changes to:- ${star.dataset.rating}`
        
        for(let i = 0; i < star.dataset.rating; i++){
            stars[i].classList.add('temp')
        }
    })
})

stars.forEach((star,idx)=>{
    star.addEventListener("mouseout", ()=>{
        temp_count.innerHTML = `rate changes to:- 0`
        for(let i = 0; i < star.dataset.rating; i++){
            stars[i].classList.remove('temp')
        }

    })
})