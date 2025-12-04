const playBtn = document.getElementById("playBtn");
const resultText = document.getElementById("resultText");
const playerGuess = document.getElementById("playerGuess");

playBtn.addEventListener("click", () => {
    let guess = Number(playerGuess.value);

    if (guess < 1 || guess > 10 || guess === "") {
        resultText.textContent = "Masukkan angka 1 sampai 10!";
        resultText.style.color = "#ffeb3b";
        return;
    }

    let magicNumber = Math.floor(Math.random() * 10) + 1;

    if (guess === magicNumber) {
        resultText.textContent = `🎉 Kamu Benar! Angkanya adalah ${magicNumber}!`;
        resultText.style.color = "#00ff99";
    } else {
        resultText.textContent = `❌ Salah! Angka Magic: ${magicNumber}`;
        resultText.style.color = "#ff4444";
    }
});
