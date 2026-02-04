
document.getElementById("noBtn").addEventListener("click", function() {
    alert("Tak to zkus znovu... 😉");
});

document.getElementById("yesBtn").addEventListener("click", function() {
    document.body.innerHTML = "<h1>Děkuju! 💖❤️ Miluju tě!</h1>";
    
    // Animace srdíček
    setInterval(function() {
        let heart = document.createElement("div");
        heart.className = "heart";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.fontSize = 20 + Math.random() * 30 + "px";
        heart.innerHTML = "❤️";
        document.body.appendChild(heart);

        // po 4s se srdíčko smaže
        setTimeout(() => {
            heart.remove();
        }, 4000);
    }, 300); // každých 0,3 sekundy nové srdíčko
});
