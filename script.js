const question = document.querySelector(".question")
const gif = document.querySelector(".gif")
const yesBtn = document.querySelector(".yes-Btn")
const noBtn = document.querySelector(".no-Btn")

yesBtn.addEventListener("click", ()=>{
    question.innerHTML = "good boyyyyy😚";
    gif.src="https://th.bing.com/th/id/OIP.5LXKouaF3beBDfLISUwG7wHaHa?w=198&h=198&c=7&r=0&o=7&pid=1.7&rm=3"
})

noBtn.addEventListener("click", () => {
    const noBtnRect = noBtn.getBoundingClientRect();
    const maxX = window.innerWidth - noBtnRect.width;
    const maxY = window.innerHeight - noBtnRect.height;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
})
 