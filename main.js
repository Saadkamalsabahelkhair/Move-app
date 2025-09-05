const moves = [
    {id : 1, name : "Alladin" , img : "images/6f220f30cbdfc7347faaec00745941eb-d36l2gz.jpg"},
    {id : 2, name : "BRAVE" , img : "images/Brave.jpg"},
    {id : 3, name : "LION KING" , img : "images/Lione-King.webp"},
    {id : 4, name : "MAVKA" , img : "images/Mavka.jpg"},
    {id : 5, name : "MULAN" , img : "images/Mulan.webp"},
    {id : 6, name : "THE ARISTOCATS" , img : "images/the-aristocats.jpeg"},
    {id : 7, name : "MONSTERS, INC" , img : "images/cce128c2c4ada8cf9416272b5a98aee5.jpg"},
    {id : 8, name : "COCO" , img : "images/COCO.webp"},
]

const move_list = document.getElementById("move-list");
const burger = document.getElementById("burger");
const close = document.getElementById("close")
const side_nav = document.getElementById("side-nav")

burger.addEventListener('click' , () => {
    side_nav.style.left = 0;
})
close.addEventListener('click' , () => {
    side_nav.style.left = '-350px';
})

moves.forEach((move) => {
    const moveDiv = document.createElement("div");
    moveDiv.classList.add("item");
    moveDiv.innerHTML = `
        <img src="${move.img}" alt="${move.name}">
    `;
    move_list.appendChild(moveDiv);
    moveDiv.addEventListener("click", () => handelChangeBg(move.id));
})

const bgImage = document.getElementById("bg-image");
const title = document.getElementById("title");

const handelChangeBg = (id) => {
    const move = moves.find((move) => move.id === id);
    bgImage.src = move.img;
    title.innerText = move.name;
}
