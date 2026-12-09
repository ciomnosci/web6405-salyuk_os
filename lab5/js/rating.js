const table = document.getElementById("rating-body");
const result = document.getElementById("rating-result");

async function loadRating() {
    try {
        const response = await fetch("http://localhost:8000/api/rating", {
            cache: "no-store"
        });
        if (!response.ok) throw new Error("Ошибка запроса");

        const data = await response.json();
        if (!Array.isArray(data.data)) throw new Error("Неверные данные");
        table.textContent = "";

        for (const item of data.data) {
            const row = table.insertRow();
            const place = row.insertCell();
            place.textContent = item.place;
            place.className = "place";

            const crime = row.insertCell();
            crime.textContent = item.crime;
            crime.className = "crime-name";

            const damage = row.insertCell();
            damage.textContent = item.damage;
            damage.className = "damage";
        }

        result.textContent = "Обновлено: " + new Date().toLocaleTimeString();
        result.className = "form-result success";
    } catch {
        result.textContent = "Не удалось загрузить рейтинг";
        result.className = "form-result error";
    }
}

loadRating();
setInterval(loadRating, 300000);
