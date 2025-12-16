function openWiki(fruit) {
    window.open("https://en.wikipedia.org/wiki/" + fruit, "_blank");
}

function searchFruit() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let fruits = document.getElementsByClassName("fruit-card");

    for (let i = 0; i < fruits.length; i++) {
        let fruitName = fruits[i].getAttribute("data-name");

        if (fruitName.includes(input)) {
            fruits[i].style.opacity = "1";
            fruits[i].style.transform = "scale(1)";
            fruits[i].style.pointerEvents = "auto";
        } else {
            fruits[i].style.opacity = "0";
            fruits[i].style.transform = "scale(0.8)";
            fruits[i].style.pointerEvents = "none";
        }
    }
}

function shuffleFruits() {
    const container = document.getElementById("fruitContainer");
    const fruits = Array.from(container.children);

    for (let i = fruits.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        container.appendChild(fruits[j]);
        fruits.splice(j, 1);
    }
}
