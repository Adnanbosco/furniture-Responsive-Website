const pageInfo = {
    titel1:"products",
    titel2:"Add product",
}

const getDBData = async () => {
    const url = `${localStorage.getItem('BASE_URL')}products.json`
    return await fetch(url).then((resp) => resp.json())
}

function listFunction(data){
    if(document.getElementById("productsJsonListData")){
        document.querySelector(".pageHeading h1").innerHTML = pageInfo.titel1
        document.querySelector(".pageHeading a").innerHTML = pageInfo.titel2
        let htmlData = ''
        var tickIcon
        var crossIcon
        for(let i = 0; i < data.length; i++){
            if(data[i].popularProduct === true){
                tickIcon = "bi bi-check-lg"
            }else{
                tickIcon = "bi bi-x"
            }
            if(data[i].topSellingProducts === true){
                crossIcon = "bi bi-check-lg"
            }else{
                crossIcon = "bi bi-x"
            }
            htmlData +=`
            <tr id="${data[i].id}">
                <th></th>
                <td>
                    <span>
                        <img src="${data[i].adminPhotoUrl}" alt="" class="me-3">
                        ${data[i].heading}
                    </span>
                </td>
                <td>
                    ${data[i].description}
                </td>
                <td>
                    ${data[i].price}
                </td>
                <td>
                    <i class="${tickIcon}"></i>
                </td>
                <td>
                    <i class="${crossIcon}"></i>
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
        document.getElementById("productsJsonListData").innerHTML = htmlData
    }
}

function addFunction(data){
    if(document.getElementById("productsFormsWrapper")){
        const id = (window.location.href).split('#')[1]
        if(id){
            const dataObject = data.find(item => item.id === id)
            document.getElementById("heading").value = dataObject.heading;
            document.getElementById("price").value = dataObject.price;
            document.getElementById("description").value = dataObject.description;
            document.getElementById("popularProduct").checked = dataObject.popularProduct;
            document.getElementById("topSellingProducts").checked = dataObject.topSellingProducts;
            document.getElementById("photoUrl").setAttribute("src",dataObject.adminPhotoUrl);            
            document.getElementById("demoImg").style.display = "none"
        }
    }
}

function introductionAddFunction (data){
    if(document.getElementById("productsIntroductionFormsWrapper")){
        document.getElementById("introHeading").value = data.heading;
        document.getElementById("introDescription").value = data.description;
        document.getElementById("link1Title").value = data.link1Title;
        document.getElementById("link1Url").value = data.link1Url;
    }
}

getDBData().then((resp) => {
    listFunction(resp.list)
    addFunction(resp.list)
    introductionAddFunction(resp.introduction)
})