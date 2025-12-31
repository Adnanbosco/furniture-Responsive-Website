const pageInfo = {
    titel1:"Modern Interior",
    titel2:"Add Modern Interior",
}
const getDBData = async () => {
    const url = `${localStorage.getItem('BASE_URL')}modernInterior.json`
    return await fetch(url).then((resp) => resp.json())
}
function listFunction (data){
    if(document.getElementById("modernInteriorJsonListData")){
        document.querySelector(".pageHeading h1").innerHTML = pageInfo.titel1
        document.querySelector(".pageHeading a").innerHTML = pageInfo.titel2
        let htmlData = ''
        for(let i = 0; i < data.length; i++){
            htmlData += `
                <tr id="${data[i].id}">
                    <th></th>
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
        document.getElementById("modernInteriorJsonListData").innerHTML = htmlData
    }
}

function addFunction(data){
    if(document.getElementById("modernInteriorFormsWrapper")){
        const id = (window.location.href).split('#')[1]
        if(id){
            const dataObject = data.find(item => item.id === id)
            document.getElementById("description").value = dataObject.description;
        }
    }
}

function introductionAddFunction (data){
    if(document.getElementById("modernInteriorIntroductionFormsWrapper")){
        document.getElementById("introHeading").value = data.heading;
        document.getElementById("introDescription").value = data.description;
    }
}

getDBData().then((resp) => {
    listFunction(resp.list)
    addFunction(resp.list)
    introductionAddFunction(resp.introduction)
})