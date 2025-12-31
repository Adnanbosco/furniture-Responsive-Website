const pageInfo = {
    titel1:"Why Choose Us",
    titel2:"Add Why Choose Us",
}
const getDBData = async () => {
    const url = `${localStorage.getItem('BASE_URL')}whyChooseUs.json`
    return await fetch(url).then((resp) => resp.json())
}
function listFunction (data){
    if(document.getElementById("whyChooseUsJsonListData")){
        document.querySelector(".pageHeading h1").innerHTML = pageInfo.titel1
        document.querySelector(".pageHeading a").innerHTML = pageInfo.titel2
        let htmlData = ''
        for(let i = 0; i < data.length; i++){
            htmlData += `
                <tr id="${data[i].id}">
                    <th></th>
                    <td>
                        <span class="d-flex align-items-center">
                            <img src="${data[i].adminPhotoUrl}" alt="" class="me-3"  style="border-radius:6px; height:53px; width:30px">
                            ${data[i].heading}
                        </span>
                    </td>
                    <td>
                    ${data[i].description}
                    </td>
                    <td>
                        <div class="action d-flex">
                            <a href="add.html#${data[i].id}"  class="text-secondary btnEdit bi bi-pencil-fill me-3"></a>
                            <a href="javascript:;" class="text-secondary btnDelete bi bi-trash3 "></a>
                        </div>
                    </td>
                </tr>
            `
        }
        document.getElementById("whyChooseUsJsonListData").innerHTML = htmlData
    }
}

function addFunction(data){
    if(document.getElementById("whyChooseUsFormsWrapper")){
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
    if(document.getElementById("whyChooseUsIntroductionFormsWrapper")){
        document.getElementById("introHeading").value = data.heading;
        document.getElementById("introDescription").value = data.description;
    }
}

getDBData().then((resp) => {
    listFunction(resp.list)
    addFunction(resp.list)
    introductionAddFunction(resp.introduction)
})