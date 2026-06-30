const text = "Ada sesuatu yang ingin aku sampaikan...";
let i = 0;

function ketik() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(ketik, 60);
    }
}

window.onload = ketik;

const tombol = document.getElementById("mulai");

tombol.addEventListener("click", function () {

    document.querySelector(".container").innerHTML = `
        <h1>😊 Ada satu pertanyaan...</h1>

        <p style="font-size:20px;">
            Mau jalan sama aku akhir pekan ini? ❤️
        </p>

        <br>

        <button onclick="jawabYa()">Mau ❤️</button>

        <button id="tidak" style="margin-left:15px;">
            Belum 😅
        </button>
    `;

    const tidak = document.getElementById("tidak");

    tidak.addEventListener("mouseover", function () {

        tidak.style.position = "absolute";

        tidak.style.left = Math.random() * 70 + "%";

        tidak.style.top = Math.random() * 70 + "%";

    });

});

function jawabYa() {

    document.querySelector(".container").innerHTML = `
        <h1>🎉 Yeay!!</h1>

        <p>
            Makasih yaa ❤️<br><br>
            Berarti kita jadi jalan 😊
        </p>
    `;

}

setInterval(() => {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = Math.random() * 20 + 15 + "px";

    heart.style.animationDuration = Math.random() * 3 + 2 + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    },5000);

},300);