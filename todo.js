let btn =document.querySelector("button");
let inp =document.querySelector("input");
let ul =document.querySelector("ul");

btn.addEventListener("click",function(){
    let item = document.createElement("li")
    item.innerText = inp.value
    let delBtn =document.createElement("button")
    delBtn.innerText = "Delete"
    item.append(delBtn)
    ul.append(item)
    inp.value = "";
})

ul.addEventListener("click",function(event){
    if(event.target.nodeName == "BUTTON"){
        let listItem = event.target.parentElement;
        listItem.remove()
    }
})


//----it's not working when we ceating new list 

// let delBtns=document.querySelectorAll(".delete")
// for(delBtn  of delBtns){
//     delBtn.addEventListener("click",function(){
//         let par = this.parentElement;
//         console.log("element deleted")
//         par.remove()
//     })
// }