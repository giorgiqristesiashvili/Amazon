const allBtn = document.querySelector(".all");
const leftBar = document.querySelector(".left-search");
const cancelBtn = document.querySelector(".cancel-search");
const mainBox = document.querySelector(".main");
const mainBox2 = document.querySelector(".main-box");
const aBtn = document.querySelector(".a-btn");



allBtn.addEventListener("click", ()=>{
    leftBar.style.display = "block";
    cancelBtn.style.display = "block"
})

cancelBtn.addEventListener("click", ()=> {
    leftBar.style.display = "none"
    cancelBtn.style.display = "none"
})

aBtn.addEventListener("click", ()=>{
    mainBox.style.display = "none"
    mainBox2.style.display = "block"
})


const search = () =>{
    const searchBox = document.getElementById("search-item").value.toUpperCase();
    const products = document.querySelectorAll(".gift-card");
    const dropDown = document.getElementById("dropdown-list");

    dropDown.innerHTML = "";

   if(searchBox === "") {
    dropDown.style.display = "none"
    return
   }


   products.forEach(product => {
    let match = product.getElementsByTagName("p")[0];

    if(match){
        let textValue = match.innerText || match.innerHTML;

        if(textValue.toUpperCase().includes(searchBox)) {
            let item = document.createElement("div");
            item.classList.add("item");
            item.textContent = textValue;

            item.addEventListener("click", ()=>{
                document.getElementById("search-item").value = textValue;
                dropDown.style.display = "none"
            })

            dropDown.appendChild(item)
        }
    }
   })

   dropDown.style.display = "block"
}