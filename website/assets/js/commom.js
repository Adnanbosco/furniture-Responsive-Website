localStorage.setItem("BASE_URL", "http://127.0.0.1:5501/db/")

function animation(){
    const x = window.innerHeight * 0.5
    const articleArr = document.querySelectorAll('.innerWrapper')
    const io = new IntersectionObserver((entries, observer)=>{entries.forEach( entry => {
        if(entry.isIntersecting){
            let target = entry.target.id
            if(target){
                console.log("down")
                if(document.querySelector(`.innerWrapper#${target} .lhsAnimation`)){
                    document.querySelector(`.innerWrapper#${target} .lhsAnimation`).classList.add('showContent')
                }
                if(document.querySelector(`.innerWrapper#${target} .rhsAnimation`)){
                    document.querySelector(`.innerWrapper#${target} .rhsAnimation`).classList.add('showContent')
                }
                if(document.querySelector(`.innerWrapper#${target} .contentAnimation`)){
                    document.querySelector(`.innerWrapper#${target} .contentAnimation`).classList.add('showContent')
                }
           }
        }
    })
    },{
        root: null,
        rootMargin: `${-x}px`,
        threshold: 0
    })
    articleArr.forEach(article => io.observe(article))  
}
animation();


 // header   
 function showHide() {
    const x = document.getElementById("hamMenuUl");
    const open = document.getElementById("hamMenuIcon");
    const close = document.getElementById("crosHamMenuIcon");
    const y = document.getElementById("headerWrap");
    if (x.style.display === "block") {
        x.style.display = "none";
        open.style.display = "block";
        close.style.display = "none";
    } else {
        open.style.display = "none";
        close.style.display = "block";
        x.style.display = "block";
    }
}
// header



/// footer form
function contactUsFormFooterSubmit(event) {
    event.preventDefault(); // Prevent form from submitting
    const form = document.getElementById('contactUsFormFooter');
    const name = form.elements['nameContactUsFooter'].value;
    const email = form.elements['emailContactUsFooter'].value; 
    if (!name || !email){
        alert("Please enter all mendatori fields");
        if(name == ""){
            document.getElementById('nameContactUsFooterError').classList.add('showError')
        }else{
            document.getElementById('nameContactUsFooterError').classList.remove('showError')
        }
        if(email == ""){
            document.getElementById('emailContactUsFooterError').classList.add('showError')
        }else{
            document.getElementById('emailContactUsFooterError').classList.remove('showError')
        }
    }else{
        console.log('Name:', name);
        console.log('Email:', email);
        document.getElementById('nameContactUsFooterError').classList.remove('showError')
        document.getElementById('emailContactUsFooterError').classList.remove('showError')
        alert('Form submitted successfully!');
        form.reset();
    }
}

/// contact us form


// const carouselI = document.getElementById("contactUsForm").querySelectorAll("div > .errorMessage");

// const nameborder = document.getElementById('firstNameContactUs');
// const emailborder = document.getElementById('emailContactUs');
// const textborder = document.getElementById('textContactUs');




// const container = ;
// const matches = document.getElementById("contactUsForm").querySelectorAll("div.inputWrapper");
// const errorMessage = document.getElementById("wrapper")
function contactUsFormSubmit(event) {
    event.preventDefault();
    const form = document.getElementById('contactUsForm');
    const name = form.elements['firstNameContactUs'].value;
    const lastName = form.elements['lastNameContactUs'].value; 
    const email = form.elements['emailContactUs'].value; 
    const text = form.elements['textContactUs'].value; 
    if (!name || !email || !text) {
        alert("Please enter all mendatori fields");
        if(name == ""){
            document.getElementById('firstNameContactUs').parentNode.classList.add('showError')
        }else{
            document.getElementById('firstNameContactUs').parentNode.classList.remove('showError')
        }
        if(email == ""){
            document.getElementById('emailContactUs').parentNode.classList.add('showError')
        }else{
            document.getElementById('emailContactUs').parentNode.classList.remove('showError')
        }
        if(text == ""){
            document.getElementById('textContactUs').parentNode.classList.add('showError')
        }else{
            document.getElementById('textContactUs').parentNode.classList.remove('showError')
        }1
    }else{
        console.log('First Name:', name);
        console.log('Last Name:', lastName);
        console.log('Email:', email);
        console.log('Text:', text);
        document.getElementById('firstNameContactUs').parentNode.classList.remove('showError')
        document.getElementById('emailContactUs').parentNode.classList.remove('showError')
        document.getElementById('textContactUs').parentNode.classList.remove('showError')
        alert('Form submitted successfully!');
        form.reset(); // Reset all form values
    }
}


const getDBData = async (filename) => { 
    const url = `${localStorage.getItem('BASE_URL')}${filename}.json`
    return await fetch(url).then((resp) => resp.json())
}

//////////////////////////////// TESTIMONIAL //////////////////////////////////////////////////

const testimonialFunc = (index) => {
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




function getTestimonialJsonData(){
    getDBData("testimonial").then((resp) => {
        if( document.getElementById("carouselWrapperS10") ) {
            let htmlData = ''
            for(let i = 0; i < resp.length; i++){
                htmlData += `
                <li>
                    <p>${resp[i].description}</p>
                    <img src="${resp[i].userPhotoUrl}" alt="image">
                    <h3>${resp[i].heading}</h3>
                    <span>${resp[i].designation}</span>
                </li>
              `
            }
            document.getElementById("carouselWrapperS10").innerHTML = htmlData
            onLoadTestmonialFunc();
        }
    })
}
getTestimonialJsonData()






function getShopJsonData (){
    getDBData("products").then((resp) => {
        let n = resp.list.length
        if(document.getElementById("ProductsWrapper")) {
            n = 3
            if(document.getElementsByClassName("productsLhsWrapper")){
                document.querySelector(".productsLhsWrapper h2").innerHTML = resp.introduction.heading
                document.querySelector(".productsLhsWrapper p").innerHTML = resp.introduction.description
                // document.querySelector(".productsLhsWrapper a").innerHTML = resp.introduction.link1Title
                // console.log(resp.introduction.link1Title,'awdawdawdwa')
            }
            document.querySelector(".productsLhsWrapper").innerHTML+=`
                <a href="${resp.introduction.link1Url}" class="button buttonBlack buttonBlackHover">${resp.introduction.link1Title}</a>
            `
        }
        if(document.getElementById("shopProductsWrapper")|| document.getElementById("ProductsWrapper")){
            let htmlData = ''
            // let productList = resp.list
            // if(document.getElementById("ProductsWrapper"))
            //     productList = resp.list.filter(f => f.popularProduct)

            const productList = document.getElementById("ProductsWrapper") ? resp.list.filter(f => f.popularProduct) : resp.list

            for(let i = 0; i < productList.length; i++){
                htmlData +=`
                    <li>
                        <a href="#">
                            <img src="${productList[i].userPhotoUrl}" alt="product-image">
                            <h3>${productList[i].heading}</h3>
                            <p>${productList[i].price}</p>
                            <span>
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <line x1="9" y1="4.37114e-08" x2="9" y2="18" stroke="white" stroke-width="2"/>
                                    <line y1="9" x2="18" y2="9" stroke="white" stroke-width="2"/>
                                </svg>
                            </span>
                        </a>
                    </li>
                `
            }
            if(n < 4){
                document.getElementById("ProductsWrapper").innerHTML = htmlData
            }else{
                document.getElementById("shopProductsWrapper").innerHTML = htmlData
            }
        }
        if(document.getElementById("productsWithDescriptionWrapper")){
            let htmlData = ''
            const topSellingProductsList = resp.list.filter(f => f.topSellingProducts)
            for(let i = 0 ; i < topSellingProductsList.length; i++){
                htmlData += `
                    <li>
                        <div class="imageWrapper">
                            <img src="${topSellingProductsList[i].userPhotoUrl}" alt="product-image">
                        </div>
                        <div class="content">
                            <h3 class="sText">${topSellingProductsList[i].heading}</h3>
                            <p class="sText">${topSellingProductsList[i].description}</p>
                            <a href="shop.html" class="sText">Read More</a>
                        </div>
                    </li>
                `
            }
            document.getElementById("productsWithDescriptionWrapper").innerHTML = htmlData
        }
    })
}
getShopJsonData()

function getteamsJsonData (){
    getDBData("teams").then((resp) => {
        if(document.getElementById("teamsCardsWrapper")){
            let htmlData =''
            for(let i = 0 ; i < resp.length ; i++){
                htmlData += `
                    <li>
                        <div class="imageWrapper">
                            <img src="${resp[i].userPhotoUrl}" alt="product-image">
                        </div>
                        <div class="content">
                            <a href="#">${resp[i].heading}</a>
                            <h3 class="sText">${resp[i].designation}</h3>
                            <p class="sText">${resp[i].description}</p>
                            <a href="#" class="sText">Learn More</a>
                        </div>
                    </li>
                `
            }
            document.getElementById("teamsCardsWrapper").innerHTML = htmlData
        }
    })
}

getteamsJsonData()


function homeJsonData(){
    getDBData("home").then((resp) => {
        if(document.getElementById("one")){
            let htmlData =''
            htmlData =`
                <div class="lhs lhsAnimation">
                    <h1>${resp.heading}</h1>
                    <p class="sText">${resp.description}</p>
                    <div class="buttonWrapper">
                        <a href="${resp.link1Url}" class="button buttonYellowHover buttonYellow">${resp.link1Title}</a>
                        <a href="${resp.link2Url}" class="button buttonOutlined buttonOutlinedHover">${resp.link2Title}</a>
                    </div>
                </div>
                <div class="rhs rhsAnimation">
                    <img src="assets/images/section-1.png" alt="image">
                </div>
            `
            document.getElementById("one").innerHTML = htmlData
        }
    })
}
homeJsonData()

function getWhyChooseUsJsonData (){
    getDBData("whyChooseUs").then((resp) => {
        if(document.getElementById("whyChooseUsCardsWrapper")){
            document.querySelector(".lhsContentWrapper h2").innerHTML = resp.introduction.heading
            document.querySelector(".lhsContentWrapper p").innerHTML = resp.introduction.description
            let htmlData =''
                for(let i = 0 ; i < resp.list.length ; i++){
                htmlData += `
                    <li>
                        <div class="imageWrapper">
                            <img src="${resp.list[i].userPhotoUrl}" style="width:46px; height:46px;" alt="image">
                        </div>
                        <h3>${resp.list[i].heading}</h3>
                        <p class="sText">${resp.list[i].description}</p>
                    </li>
                `
            }
            document.getElementById("whyChooseUsCardsWrapper").innerHTML = htmlData
        }
    })
}
getWhyChooseUsJsonData()

function getServicesJsonData (){
    getDBData("services").then((resp) => {
        if(document.getElementById("servicesCardsWrapper")){
            let htmlData =''
                for(let i = 0 ; i < resp.list.length ; i++){
                htmlData += `
                    <li>
                        <div class="imageWrapper">
                            <img src="${resp.list[i].userPhotoUrl}" style="width:46px; height:46px;" alt="image">
                        </div>
                        <h3>${resp.list[i].heading}</h3>
                        <p class="sText">${resp.list[i].description}</p>
                    </li>
                `
            }
            document.getElementById("servicesCardsWrapper").innerHTML = htmlData
        }
    })
}
getServicesJsonData()

function getModernInteriorJsonData (){
    getDBData("modernInterior").then((resp) => {
        if(document.getElementById("modernInteriorCardsWrapper")){
            document.querySelector(".rhsContentWrapper h2").innerHTML = resp.introduction.heading
            document.querySelector(".rhsContentWrapper p").innerHTML = resp.introduction.description
            document.querySelector(".modernInteriorRhs a").innerHTML = resp.introduction.link1Title
            let htmlData =''
                for(let i = 0 ; i < resp.list.length ; i++){
                htmlData += `
                    <li>
                        <p class="sText">${resp.list[i].description}</p>
                    </li>
                `
            }
            document.getElementById("modernInteriorCardsWrapper").innerHTML = htmlData
        }
    })
}
getModernInteriorJsonData()


