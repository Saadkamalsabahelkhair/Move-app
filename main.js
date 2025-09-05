const moves = [
    {id : 1, name : "Alladin" , img : "images/6f220f30cbdfc7347faaec00745941eb-d36l2gz.jpg" , link : "https://youtu.be/eTjHiQKJUDY"},
    {id : 2, name : "BRAVE" , img : "images/Brave.jpg" , link : "https://youtu.be/6CKcqIahedc"},
    {id : 3, name : "LION KING" , img : "images/Lione-King.webp", link : "https://youtu.be/lFzVJEksoDY"},
    {id : 4, name : "MAVKA" , img : "images/Mavka.jpg", link : "https://youtu.be/GXaMT5pX12w"},
    {id : 5, name : "MULAN" , img : "images/Mulan.webp", link : "https://youtu.be/KK8FHdFluOQ"},
    {id : 6, name : "THE ARISTOCATS" , img : "images/the-aristocats.jpeg", link : "https://youtu.be/zDCPJ3FH8hA"},
    {id : 7, name : "MONSTERS, INC" , img : "images/cce128c2c4ada8cf9416272b5a98aee5.jpg", link : "https://youtu.be/CGbgaHoapFM"},
    {id : 8, name : "COCO" , img : "images/COCO.webp", link : "https://youtu.be/xlnPHQ3TLX8"},
]

const move_list = document.getElementById("move-list");
const burger = document.getElementById("burger");
const close = document.getElementById("close")
const side_nav = document.getElementById("side-nav")
const moveLink = document.getElementById("move-link");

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
    moveLink.href = move.link;
}
