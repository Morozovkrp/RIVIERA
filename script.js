
const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();

    const user = tg.initDataUnsafe?.user;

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
}
