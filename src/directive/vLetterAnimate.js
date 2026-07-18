export default {
    mounted(el) {
        const elements = el.querySelectorAll("span, strong, i");

        elements.forEach((el) => {
            const text = el.innerText.trim();
            const wordWrapper = document.createElement("span");
            wordWrapper.className = "word";
            wordWrapper.style.whiteSpace = "nowrap";

            text.split("").forEach((letter) => {
                const letterSpan = document.createElement("span");
                letterSpan.className =
                    "letter text-3xl md:text-4xl/12 xl:text-[3vw]/[3.4vw]";
                letterSpan.style.display = "inline-block";
                letterSpan.textContent = letter;
                wordWrapper.appendChild(letterSpan);
            });

            el.innerHTML = "";
            el.appendChild(wordWrapper);
        });
    },
};
