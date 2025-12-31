const pageInfo = {
    titel1:"Teams",
    titel2:"Add Team",
}

const getDBData = async () => {
    const url = `${localStorage.getItem('BASE_URL')}teams.json`
    return await fetch(url).then((resp) => resp.json())
}

function listFunction(data){
    if(document.getElementById("teamsJsonListData")){
        document.querySelector(".pageHeading h1").innerHTML = pageInfo.titel1
        document.querySelector(".pageHeading a").innerHTML = pageInfo.titel2
        let htmlData = ''
        for(let i = 0; i < data.length; i++){
            htmlData +=`
            <tr ${data[i].id}>
                <th scope="row" class=""></th>
                <td>
                    <span class="d-flex align-items-center">
                        <img src="${data[i].adminPhotoUrl}" alt="" class="me-3" style="border-radius: 6px; width: 53px; height: 53px;">
                        ${data[i].heading}
                    </span>
                </td>
                <td>${data[i].designation}</td>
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
        document.getElementById("teamsJsonListData").innerHTML = htmlData
    }
}


function addFunction(data){
    if(document.getElementById("teamsFormsWrapper")){
        const id = (window.location.href).split('#')[1]
        if(id){
            const dataObject = data.find(item => item.id === id)
            document.getElementById("heading").value = dataObject.heading;
            document.getElementById("designation").value = dataObject.designation;
            document.getElementById("description").value = dataObject.description;
            document.getElementById("photoUrl").setAttribute("src",dataObject.adminPhotoUrl);
            document.getElementById("photoUrl").style.display = "block"
            document.getElementById("demoImg").style.display = "none"
        }
    }
}

getDBData().then((resp) => {
    listFunction(resp)
    addFunction(resp)
})