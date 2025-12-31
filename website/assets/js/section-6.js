/*
function testimonialFunc(index) {
    const image1 = document.getElementById("carouselWrapperS10").querySelectorAll("img");
    const image = document.getElementById("carouselWrapperS10").querySelectorAll("li");
    const carousel = document.getElementById("controlerS10").querySelectorAll("li");
    for(let i = 0 ; i < image.length ; i++){
        if(i == index){
            image[i].style.display = "block";
            image[i].style.backgroundColor = "  ";
            image1[i].style.display = "block";
            image1[i].style.backgroundColor = "  ";
            carousel[i].querySelector("a").classList.add("active");
        }else{
            carousel[i].querySelector("a").classList.remove("active");
            image[i].style.display = "none";
            image1[i].style.display = "none";
        }
    }
}


function onLoadTestmonialFunc() {
    const carouselI = document.getElementById("carouselWrapperS10").querySelectorAll("li");
    const carouselS10 = document.getElementById("controlerS10");
    for(let i = 0; i < carouselI.length ; i++){
        carouselS10.innerHTML += `<li><a href="javaScript:;" onclick="testimonialFunc(${i})"  title="title${i}" ></a></li>`
    }
    const image = document.getElementById("carouselWrapperS10").querySelectorAll("li");
    let count = 0;
    testimonialFunc(0);
    setInterval(()=>{ 
        testimonialFunc(count);
        count++;
        if(count == image.length){
            count = 0;
        }
    },2000);
}
onLoadTestmonialFunc();
*/