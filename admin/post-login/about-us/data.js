const getDBData = async () => {
    const url = `${localStorage.getItem('BASE_URL')}aboutUs.json`
    return await fetch(url).then((resp) => resp.json())
}
function aboutUsIntroductionFunction(data){
    if(document.getElementById("aboutUsFormsWrapper")){
        document.querySelector(".pageHeading h1").innerHTML = "About Us Introduction";
        document.getElementById("heading").value = data.heading;
        document.getElementById("description").value = data.description;
        document.getElementById("link1Url").value = data.link1Url;
        document.getElementById("link1Title").value = data.link1Title;
        document.getElementById("link2Url").value = data.link2Url;
        document.getElementById("link2Title").value = data.link2Title;
    }
}

getDBData().then(resp => {
    aboutUsIntroductionFunction(resp)
})