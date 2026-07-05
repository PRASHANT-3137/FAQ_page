const questions = document.querySelectorAll(".question");
for (let question of questions) {
    question.addEventListener("click", () => {
        let answer = question.nextElementSibling;
        let icon = question.querySelector("img");
        if (answer.style.display === "block") {
            answer.style.display = "none";
            icon.src = "icon-plus.svg";
        }
        else {
            answer.style.display = "block";
            icon.src = "icon-minus.svg";
        }
    });
}
