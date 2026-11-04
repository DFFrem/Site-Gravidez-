
/* =================================
   CONFIGURAÇÃO DA GRAVIDEZ
================================= */

// Altere estes valores conforme a gestação real.
const pregnancyConfig = {
    startDate: "2026-11-04",
    startingWeek: 13,
    startingDay: 5
};

/*
  startDate = data em que a idade gestacional
  startingWeek e startingDay eram verdadeiros.
  
  Exemplo: se em 04/11/2026 a Duda estiver
  com 12 semanas e 3 dias, coloque:
  startingWeek: 12
  startingDay: 3
*/

const babyGrowth = {
    12: { fruit: "Limão", emoji: "🍋", size: "5,4 cm", weight: "14 g" },
    13: { fruit: "Limão-siciliano", emoji: "🍋", size: "7,4 cm", weight: "23 g" },
    14: { fruit: "Limão grande", emoji: "🍋", size: "8,7 cm", weight: "43 g" },
    15: { fruit: "Maçã", emoji: "🍎", size: "10,1 cm", weight: "70 g" },
    16: { fruit: "Abacate", emoji: "🥑", size: "11,6 cm", weight: "100 g" },
    17: { fruit: "Pera", emoji: "🍐", size: "13 cm", weight: "140 g" },
    18: { fruit: "Pimentão", emoji: "🫑", size: "14,2 cm", weight: "190 g" },
    19: { fruit: "Manga", emoji: "🥭", size: "15,3 cm", weight: "240 g" },
    20: { fruit: "Banana", emoji: "🍌", size: "16,4 cm", weight: "300 g" },
    21: { fruit: "Cenoura", emoji: "🥕", size: "26,7 cm", weight: "360 g" },
    22: { fruit: "Mamão pequeno", emoji: "🥭", size: "27,8 cm", weight: "430 g" },
    23: { fruit: "Toranja", emoji: "🍊", size: "28,9 cm", weight: "500 g" },
    24: { fruit: "Milho", emoji: "🌽", size: "30 cm", weight: "600 g" },
    25: { fruit: "Couve-flor", emoji: "🥦", size: "34,6 cm", weight: "660 g" },
    26: { fruit: "Alface", emoji: "🥬", size: "35,6 cm", weight: "760 g" },
    27: { fruit: "Couve-flor grande", emoji: "🥦", size: "36,6 cm", weight: "875 g" },
    28: { fruit: "Berinjela", emoji: "🍆", size: "37,6 cm", weight: "1 kg" },
    29: { fruit: "Abóbora pequena", emoji: "🎃", size: "38,6 cm", weight: "1,15 kg" },
    30: { fruit: "Repolho", emoji: "🥬", size: "39,9 cm", weight: "1,32 kg" },
    31: { fruit: "Coco", emoji: "🥥", size: "41,1 cm", weight: "1,5 kg" },
    32: { fruit: "Abóbora", emoji: "🎃", size: "42,4 cm", weight: "1,7 kg" },
    33: { fruit: "Abacaxi", emoji: "🍍", size: "43,7 cm", weight: "1,9 kg" },
    34: { fruit: "Melão", emoji: "🍈", size: "45 cm", weight: "2,15 kg" },
    35: { fruit: "Melão grande", emoji: "🍈", size: "46,2 cm", weight: "2,4 kg" },
    36: { fruit: "Alface-romana", emoji: "🥬", size: "47,4 cm", weight: "2,6 kg" },
    37: { fruit: "Acelga", emoji: "🥬", size: "48,6 cm", weight: "2,9 kg" },
    38: { fruit: "Abóbora pequena", emoji: "🎃", size: "49,8 cm", weight: "3,1 kg" },
    39: { fruit: "Melancia pequena", emoji: "🍉", size: "50,7 cm", weight: "3,3 kg" },
    40: { fruit: "Melancia", emoji: "🍉", size: "51,2 cm", weight: "3,5 kg" }
};

let currentWeek = 12;
let actualWeek = 12;
let actualDay = 0;

/* =================================
   CÁLCULO DA GESTAÇÃO
================================= */

function calculatePregnancy() {
    const start = new Date(
        pregnancyConfig.startDate + "T12:00:00"
    );

    const today = new Date();
    today.setHours(12, 0, 0, 0);

    const difference = Math.floor(
        (today - start) / (1000 * 60 * 60 * 24)
    );

    const totalDays =
        pregnancyConfig.startingWeek * 7 +
        pregnancyConfig.startingDay +
        difference;

    const safeDays = Math.max(0, totalDays);

    actualWeek = Math.floor(safeDays / 7);
    actualDay = safeDays % 7;

    actualWeek = Math.min(actualWeek, 40);

    currentWeek = actualWeek;

    document.getElementById("weeks").textContent = actualWeek;
    document.getElementById("days").textContent = actualDay;

    document.getElementById("months").textContent =
        Math.floor(safeDays / 28);

    document.getElementById("pregnancy-message").textContent =
        `Estamos na ${actualWeek}ª semana e ${actualDay}º dia dessa linda jornada!`;

    showGrowth(currentWeek);
}

/* =================================
   CRESCIMENTO DO BEBÊ
================================= */

function showGrowth(week) {
    const baby = babyGrowth[week];

    if (!baby) return;

    document.getElementById("fruit-week").textContent =
        `${week}ª SEMANA`;

    document.getElementById("fruit-emoji").textContent =
        baby.emoji;

    document.getElementById("fruit-name").textContent =
        baby.fruit;

    document.getElementById("fruit-description").textContent =
        `Nosso bebê está aproximadamente do tamanho de ${baby.fruit.toLowerCase()}!`;

    document.getElementById("baby-size").textContent =
        baby.size;

    document.getElementById("baby-weight").textContent =
        baby.weight;

    document.getElementById("current-week").textContent =
        `${week} semanas`;

    document.getElementById("previous-week").disabled =
        week <= 12;

    document.getElementById("next-week").disabled =
        week >= 40;
}

/* =================================
   NAVEGAÇÃO ENTRE SEMANAS
================================= */

document.getElementById("previous-week").addEventListener("click", () => {
    if (currentWeek > 12) {
        currentWeek--;
        showGrowth(currentWeek);
    }
});

document.getElementById("next-week").addEventListener("click", () => {
    if (currentWeek < 40) {
        currentWeek++;
        showGrowth(currentWeek);
    }
});

document.getElementById("current-week-btn").addEventListener("click", () => {
    currentWeek = actualWeek;
    showGrowth(currentWeek);
});

/* =================================
   DIÁRIO DA GRAVIDEZ
================================= */

let memories = JSON.parse(
    localStorage.getItem("dudaPregnancyMemories") || "[]"
);

function renderMemories() {
    const container = document.getElementById("memories");

    container.innerHTML = "";

    memories.forEach((memory, index) => {
        const card = document.createElement("div");
        card.className = "memory-item";

        const date = document.createElement("small");
        date.textContent = memory.date;

        const message = document.createElement("p");
        message.textContent = memory.text;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Excluir lembrança";

        removeButton.addEventListener("click", () => {
            memories.splice(index, 1);

            localStorage.setItem(
                "dudaPregnancyMemories",
                JSON.stringify(memories)
            );

            renderMemories();
        });

        card.append(date, message, removeButton);
        container.appendChild(card);
    });
}

document.getElementById("save-memory").addEventListener("click", () => {
    const date = document.getElementById("diary-date").value;
    const message = document.getElementById("diary-text").value.trim();

    if (!date || !message) {
        alert("Preencha a data e a lembrança!");
        return;
    }

    memories.unshift({
        date: new Date(date + "T12:00:00").toLocaleDateString("pt-BR"),
        text: message
    });

    localStorage.setItem(
        "dudaPregnancyMemories",
        JSON.stringify(memories)
    );

    document.getElementById("diary-date").value = "";
    document.getElementById("diary-text").value = "";

    renderMemories();

    alert("Lembrança guardada com amor! ❤️");
});

/* =================================
   INICIALIZAÇÃO
================================= */

calculatePregnancy();
renderMemories();
