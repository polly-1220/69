let jokes = document.querySelector(".jokes")

function render(){
fetch("http://localhost:3000/jokes").then((res)=>res.json()).then(data=>{
    console.log(data)
    jokes.innerHTML = ""
    data.forEach(j => {
        jokes.innerHTML += joke(j)
    });
})
}

function joke(data){
    return`
     <div class="joke">
                <div class="content">
                    ${data.content}
                </div>
                <div class="buttons">
                    <div class="likes">${data.likes}</div>
                    <button class="like(${data.id})"><i class="fa-regular fa-thumbs-up"></i></button>
                    <div class="dislikes">${data.dislike}</div>
                    <button class="dislike"><i class="fa-regular fa-thumbs-down"></i></button>
                </div>
            </div>
    `
}

document.querySelector("form").addEventListener("submit", (e)=>{
    e.preventDefault()
    let.content = e.target["content"].vaule
    console.log(content)
    if (content.length < 5){
        alert("не смішно")
        return
    }
    fetch("http://localhost:3000", {
        method: "POST",
        body: JSON.stringify({content})
    }).thep(res=> res.status == 200 && location.render())
})

function like(id){
    fetch("http://localhost:3000/like?id=" + id)
    .then((res) => res.status == 200 && render()); 
}
function dislike(id){
    fetch("http://localhost:3000/dislike?id=" + id)
    .then((res) => res.status == 200 && render()); 
}