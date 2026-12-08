
document.addEventListener("DOMContentLoaded", () => {
    const tg = window.Telegram?.WebApp;

    if (tg) {
        tg.ready();
        tg.expand();
    }

    const user = tg?.initDataUnsafe?.user;
    const profile = document.querySelector(".profile");

    if (user && profile) {
        profile.innerHTML = `
            <small>ЛИЧНЫЙ КАБИНЕТ</small>
            <h2>Добро пожаловать!</h2>
            <p>ID: ${user.id}</p>
            <p>Ник: ${user.username ? "@" + user.username : "Не указан"}</p>
            <p>Имя: ${user.first_name || "Не указано"}</p>
        `;
    }

    const forms = {
        "Паспорт": ["ФИО", "Дата рождения", "Пол", "Место проживания"],
        "Медицинская карта": ["Группа крови", "Аллергии", "Медицинские отметки"],
        "Водительское удостоверение": ["ФИО", "Категории", "Дата выдачи"],
        "SIM-карта": ["Номер телефона", "Мобильный оператор"]
    };

    const formBox = document.getElementById("documentForm");
    const formTitle = document.getElementById("formTitle");
    const fields = document.getElementById("fields");
    const registrationForm = document.getElementById("registrationForm");

    if (!formBox || !formTitle || !fields || !registrationForm) {
        console.error("Не найдены элементы формы");
        return;
    }

    document.querySelectorAll(".document").forEach(card => {
        card.addEventListener("click", () => {
            const title = card.querySelector("strong")?.textContent.trim();

            if (!forms[title]) return;

            formTitle.textContent = title;
            fields.innerHTML = "";

            forms[title].forEach(field => {
                const label = document.createElement("label");
                label.textContent = field;
                label.style.display = "block";
                label.style.marginTop = "15px";

                const input = document.createElement("input");
                input.required = true;
                input.placeholder = field;
                input.style.cssText = `
                    width:100%;
                    padding:12px;
                    margin-top:7px;
                    background:#101923;
                    color:white;
                    border:1px solid #40566c;
                    border-radius:8px;
                `;

                fields.appendChild(label);
                fields.appendChild(input);
            });

            formBox.style.display = "block";
            formBox.scrollIntoView({ behavior: "smooth" });
        });
    });

    window.closeForm = function() {
        formBox.style.display = "none";
    };

    registrationForm.addEventListener("submit", async event => {
        event.preventDefault();

        if (!tg?.initData) {
            alert("Открой приложение через Telegram.");
            return;
        }

        const formData = {};

        fields.querySelectorAll("input").forEach(input => {
            formData[input.placeholder] = input.value.trim();
        });

        const button = registrationForm.querySelector('button[type="submit"]');

        if (!button) {
            alert("Не найдена кнопка отправки.");
            return;
        }

        button.disabled = true;
        button.textContent = "Отправка...";

        try {
            const response = await fetch(
                "https://soqnyuuhmohdkbimdnhe.supabase.co/functions/v1/submit-application",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "apikey": "sb_publishable__iuAlwLV5JKE5GH4iCkNhw_o1FqZ_ID"
                    },
                    body: JSON.stringify({
                        initData: tg.initData,
                        document_type: formTitle.textContent,
                        form_data: formData
                    })
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.error || "Ошибка отправки");
            }

            alert("Заявка успешно отправлена!");
            formBox.style.display = "none";
            registrationForm.reset();

        } catch (error) {
            alert("Ошибка: " + error.message);
        } finally {
            button.disabled = false;
            button.textContent = "Отправить заявку";
        }
    });
});
                                                 
