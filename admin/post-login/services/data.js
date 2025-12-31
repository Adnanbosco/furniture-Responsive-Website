const pageInfo = {
    titel1:"Services",
    titel2:"Add Services",
}
const getDBData = async () => {
    const url = `${localStorage.getItem('BASE_URL')}services.json`
    return await fetch(url).then((resp) => resp.json())
}
function listFunction(data){
    if(document.getElementById("servicesJsonListData")){
        document.querySelector(".pageHeading h1").innerHTML = pageInfo.titel1
        document.querySelector(".pageHeading a").innerHTML = pageInfo.titel2
        
        let htmlData = ''
        for(let i = 0; i < data.length; i++){
            htmlData +=`
            <tr id="${data[i].id}">
                <th></th>
                <td>
                    <span>
                        <img src="${data[i].adminPhotoUrl}" alt="" class="me-3" style="width: 33px;">
                        ${data[i].heading}
                    </span>
                </td>
                <td>
                    ${data[i].description}
                </td>
                <td>
                    <div class="action d-flex">
                        <a href="add.html#${data[i].id}" class="text-secondary btnEdit bi bi-pencil-fill me-3"></a>
                        <a href="javascript:;" class="text-secondary btnDelete bi bi-trash3 "></a>
                    </div>
                </td>
            </tr>
            `
        }
        document.getElementById("servicesJsonListData").innerHTML = htmlData
    }
}

function addFunction(data){
    if(document.getElementById("servicesFormsWrapper")){
        const id = (window.location.href).split('#')[1]
        if(id){
            const dataObject = data.find(item => item.id === id)
            document.getElementById("heading").value = dataObject.heading;
            document.getElementById("description").value = dataObject.description;
            document.getElementById("photoUrl").setAttribute("src",dataObject.adminPhotoUrl);
            document.getElementById("photoUrl").style.display = "block"
            document.getElementById("demoImg").style.display = "none"
        }
    }
}

function introductionAddFunction (data){
    if(document.getElementById("servicesIntroductionFormsWrapper")){
        document.getElementById("introHeading").value = data.heading;
        document.getElementById("introDescription").value = data.description;
        document.getElementById("link1Title").value = data.link1Title;
        document.getElementById("link1Url").value = data.link1Url;
        document.getElementById("link2Title").value = data.link2Title;
        document.getElementById("link2Url").value = data.link2Url;
    }
}

getDBData().then((resp) => {
    listFunction(resp.list)
    addFunction(resp.list)
    
    introductionAddFunction(resp.introduction)
})