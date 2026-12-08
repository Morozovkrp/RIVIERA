
const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

const user = tg?.initDataUnsafe?.user;

if (user) {
    const profile = document.querySelector(".profile");

    profile.innerHTML = `
        <small>ЛИЧНЫЙ КАБИНЕТ</small>
        <h2>Добро пожаловать!</h2>
        <p>ID: ${user.id}</p>
        <p>Ник: ${user.username ? "@" + user.username : "Не указан"}</p>
        <p>Имя: ${user.first_name || "Не указано"}</p>
    `;
}

const documents = document.querySelectorAll(".document");

const forms = {
    "Паспорт": ["ФИО", "Дата рождения", "Пол", "Место проживания"],
    "Медицинская карта": ["Группа крови", "Аллергии", "Медицинские отметки"],
    "Водительское удостоверение": ["ФИО", "Категории", "Дата выдачи"],
    "SIM-карта": ["Номер телефона", "Мобильный оператор"]
};

documents.forEach(documentCard => {
    documentCard.addEventListener("click", () => {
        const title = documentCard.querySelector("strong").textContent;
        openForm(title);
    });
});

function openForm(title) {
    document.getElementById("documentForm").style.display = "block";
    document.getElementById("formTitle").textContent = title;

    const fields = document.getElementById("fields");
    fields.innerHTML = "";

    forms[title].forEach(field => {
        fields.innerHTML += `
            <label style="display:block;margin-top:15px;">${field}</label>
            <input required placeholder="${field}"
            style="width:100%;padding:12px;margin-top:7px;
            background:#101923;color:white;border:1px solid #40566c;
            border-radius:8px;">
        `;
    });

    document.getElementById("documentForm").scrollIntoView({
        behavior: "smooth"
    });
}

function closeForm() {
    document.getElementById("documentForm").style.display = "none";
}

document.getElementById("registrationForm").addEventListener("submit", event => {
    event.preventDefault();
    alert("Форма подготовлена. Отправка заявок будет подключена следующим этапом.");
});
