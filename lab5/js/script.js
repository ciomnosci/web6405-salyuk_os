class Complaint {
    constructor(name, email, crime, message, agreement) {
        this.name = name;
        this.email = email;
        this.crime = crime;
        this.message = message;
        this.agreement = agreement;
    }

    printInfo() {
        console.log(`Жалоба на Чепу:
Имя: ${this.name}
Email: ${this.email}
Проступок: ${this.crime}
Подробности: ${this.message || "не указаны"}
Согласие: ${this.agreement ? "да" : "нет"}`);
    }
}

const form = document.getElementById("complaint-form");
const result = document.getElementById("form-result");
const button = form.querySelector("button");
const fields = form.querySelectorAll("[required]");

const hints = {
    name: "Введите имя",
    email: "Введите корректный email",
    crime: "Выберите проступок",
    agreement: "Необходимо ваше согласие"
};

function validateField(field) {
    const valid = field.validity.valid && field.value.trim() !== "";
    document.getElementById(field.id + "-hint").textContent =
        valid ? "" : hints[field.id];
    return valid;
}

for (const field of fields) {
    field.addEventListener("input", () => {
        validateField(field);
    });
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    let valid = true;
    for (const field of fields) {
        if (!validateField(field)) valid = false;
    }

    if (!valid) {
        result.textContent = "Проверьте поля формы";
        result.className = "form-result error";
        return;
    }

    const complaint = new Complaint(
        document.getElementById("name").value.trim(),
        document.getElementById("email").value.trim(),
        document.getElementById("crime").value,
        document.getElementById("message").value.trim(),
        document.getElementById("agreement").checked
    );

    complaint.printInfo();
    button.disabled = true;
    result.textContent = "Отправка...";
    result.className = "form-result";

    const response = await fetch("http://localhost:8000/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(complaint)
    }).catch(() => null);

    if (response && response.ok) {
        result.textContent = "Жалоба отправлена!";
        result.className = "form-result success";
        form.reset();
    } else {
        result.textContent = "Ошибка отправки";
        result.className = "form-result error";
    }

    button.disabled = false;
});
