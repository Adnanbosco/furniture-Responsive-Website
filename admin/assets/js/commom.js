localStorage.setItem("BASE_URL", "http://127.0.0.1:5500/db/")




function lhsDropDown(){
    var acc = document.getElementsByClassName("dropbtn");
    for (var i = 0; i < acc.length; i++) {
        acc[i].addEventListener("click", function() {
            this.classList.toggle("active");
            var dropdownContent = this.nextElementSibling;
            if (dropdownContent.style.display === "block") {
                dropdownContent.style.display = "none";
            } else {
                dropdownContent.style.display = "block";
            }
        });
    }
}
lhsDropDown();


// function notice(){
//     const dot = document.getElementById("updates");
//     const randoma = Math.floor(Math.random() * 101);
//     if(randoma > 50){
//     dot.classList.add("notification");
//     }
// }
// notice()


// this.gridButtonItems.forEach(function (item, idx) {
//     item.addEventListener('click', function () {
//         self._showContent(idx);
//     });
// });

// https://stackoverflow.com/questions/27946703/javascript-foreach-add-addeventlistener-on-all-buttons#:~:text=forEach(%20function(%20item%2C%20idx,close%20the%20content%20element%20this.s