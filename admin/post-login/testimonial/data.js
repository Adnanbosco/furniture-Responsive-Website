const pageInfo = {
  title1:"Testimonials",
  title2:"Add Testimonial",
}

const getDBData = async () => { 
  const url = `${localStorage.getItem('BASE_URL')}testimonial.json`
  return await fetch(url).then((resp) => resp.json())
}
function listFunction(data){
  if( document.getElementById("jsonListData") ) {
    document.querySelector(".pageHeading h1").innerHTML = pageInfo.title1
    document.querySelector(".pageHeading a").innerHTML = pageInfo.title2

    let htmlData = ''
    for(let i = 0; i < data.length; i++){
        htmlData += `
        <tr id="${data[i].id}">
        <th></th>
        <td>
          <span>
            <img src="${data[i].adminPhotoUrl}" alt="" class="me-3">
            ${data[i].heading}
          </span>
        </td>
        <td>${data[i].designation}</td>
        <td>${data[i].description}</td>
        <td>
        <div class="action d-flex">
            <a href="add.html#${data[i].id}" class="text-secondary btnEdit bi bi-pencil-fill me-3"></a>
            <a href="javascript:;" class="text-secondary btnDelete bi bi-trash3 "></a>
          </div>
        </td>
        </tr>
      `
    }
    document.getElementById("jsonListData").innerHTML = htmlData
  }
}

function addFunction(data){
  if( document.getElementById("formsWrapper") ) {
    // #someId
    // ?name=john&lastname=smith&age=33&gender=male
    const urlData = (window.location.href).split('#') //[url ,id]
    const id = (window.location.href).split('#')[1]
    if(id){
      const dataObject = data.find(item => item.id === id)
      document.getElementById("name").value = dataObject.heading;
      document.getElementById("designation").value = dataObject.designation;
      document.getElementById("description").value = dataObject.description;
      document.getElementById("img").setAttribute("src",dataObject.adminPhotoUrl);
      document.getElementById("img").style.display = "block"
      document.getElementById("demoImg").style.display = "none"
    }
  }
}

getDBData().then((resp) => {
  listFunction(resp)
  addFunction(resp)
})


