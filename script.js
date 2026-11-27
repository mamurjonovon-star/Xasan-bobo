// ===================== TILLAR (UZ / RU) =====================

const translations = {

    uz: {
        page_title: "Xasan bobo | Shashlik",
        nav_home: "Bosh sahifa",
        nav_menu: "Menyu",
        nav_about: "Biz haqimizda",
        nav_contact: "Aloqa",

        hero_label: "MILLIY TA'M VA SIFAT",
        hero_title1: "Haqiqiy ta'm,",
        hero_title2: "haqiqiy shashlik!",
        hero_text: "Eng sara go'sht, tabiiy ziravorlar va mahorat bilan tayyorlangan shashliklar.",
        hero_btn: "Menyuni ko'rish →",

        menu_small: "BIZNING TAOMLAR",
        menu_title: "Bizning menyu",
        menu_sub: "O'zingiz yoqtirgan taomni tanlang",

        cat_all: "Barchasi",
        cat_birinchi: "🍲 Birinchi taomlar",
        cat_firma: "👨‍🍳 Firma taomlari",
        cat_shashlik: "🍢 Shashliklar",
        cat_salat: "🥗 Salatlar va gazaklar",
        cat_garnir: "🍟 Garnirlar",

        add_btn: "Savatga qo'shish",
        currency: "so'm",

        about_small: "XASAN BOBO SHASHLIK",
        about_title1: "Har bir luqmada",
        about_title2: "o'zgacha ta'm!",
        about_text: "Biz har bir taomni mehr va e'tibor bilan tayyorlaymiz. Sifatli mahsulotlar, mazali taomlar va samimiy xizmat — bizning asosiy maqsadimiz.",

        footer_slogan: "Haqiqiy shashlik ta'mi!",
        footer_hours: "Ish vaqti",
        footer_hours_val: "Har kuni: 10:00 – 23:00",
        footer_address: "Manzil",
        footer_address_val: "Toshkent shahri, manzil...",
        footer_phone: "Telefon",
        map_text: "📍 Bu yerga Google Maps xaritasi joylashtiriladi",
        copyright: "© 2026 Xasan bobo. Barcha huquqlar himoyalangan.",

        cart_title: "Savatcha",
        cart_empty: "Savat bo'sh",
        cart_sum: "Jami:",
        order_info: "Buyurtma ma'lumotlari",
        order_name: "Ismingiz",
        order_name_ph: "Ismingizni kiriting",
        order_phone: "Telefon raqamingiz",
        order_type: "Buyurtma turi",
        order_delivery: "Yetkazib berish",
        order_pickup: "Olib ketaman",
        order_address: "Yetkazib berish manzili",
        order_address_ph: "Manzilingizni kiriting",
        order_comment: "Izoh",
        order_comment_ph: "Qo'shimcha izoh...",
        order_submit: "Buyurtma berish →",

        success_title: "Buyurtmangiz qabul qilindi!",
        success_text: "Biz siz bilan tez orada bog'lanamiz.",
        success_btn: "Yaxshi"
    },

    ru: {
        page_title: "Хасан бобо | Шашлык",
        nav_home: "Главная",
        nav_menu: "Меню",
        nav_about: "О нас",
        nav_contact: "Контакты",

        hero_label: "НАЦИОНАЛЬНЫЙ ВКУС И КАЧЕСТВО",
        hero_title1: "Настоящий вкус,",
        hero_title2: "настоящий шашлык!",
        hero_text: "Шашлыки из отборного мяса, натуральных специй и приготовленные с мастерством.",
        hero_btn: "Смотреть меню →",

        menu_small: "НАШИ БЛЮДА",
        menu_title: "Наше меню",
        menu_sub: "Выберите блюдо по вкусу",

        cat_all: "Все",
        cat_birinchi: "🍲 Первые блюда",
        cat_firma: "👨‍🍳 Фирменные блюда",
        cat_shashlik: "🍢 Шашлыки",
        cat_salat: "🥗 Салаты и закуски",
        cat_garnir: "🍟 Гарниры",

        add_btn: "В корзину",
        currency: "сум",

        about_small: "ХАСАН БОБО ШАШЛЫК",
        about_title1: "В каждом кусочке",
        about_title2: "особый вкус!",
        about_text: "Мы готовим каждое блюдо с любовью и вниманием. Качественные продукты, вкусные блюда и душевное обслуживание — наша главная цель.",

        footer_slogan: "Настоящий вкус шашлыка!",
        footer_hours: "Время работы",
        footer_hours_val: "Ежедневно: 10:00 – 23:00",
        footer_address: "Адрес",
        footer_address_val: "г. Ташкент, адрес...",
        footer_phone: "Телефон",
        map_text: "📍 Здесь будет размещена карта Google Maps",
        copyright: "© 2026 Хасан бобо. Все права защищены.",

        cart_title: "Корзина",
        cart_empty: "Корзина пуста",
        cart_sum: "Итого:",
        order_info: "Данные заказа",
        order_name: "Ваше имя",
        order_name_ph: "Введите ваше имя",
        order_phone: "Ваш номер телефона",
        order_type: "Тип заказа",
        order_delivery: "Доставка",
        order_pickup: "Самовывоз",
        order_address: "Адрес доставки",
        order_address_ph: "Введите ваш адрес",
        order_comment: "Комментарий",
        order_comment_ph: "Дополнительный комментарий...",
        order_submit: "Оформить заказ →",

        success_title: "Ваш заказ принят!",
        success_text: "Мы свяжемся с вами в ближайшее время.",
        success_btn: "Хорошо"
    }

};


// Tanlangan til (localStorage'da saqlanadi). Agar yo'q bo'lsa — null
let currentLang = localStorage.getItem("xasanLang");

if (currentLang !== "uz" && currentLang !== "ru") {
    currentLang = null;
}


// Tarjimani olish
function t(key) {
    const lang = currentLang || "uz";
    return translations[lang][key] || key;
}


// Barcha matnlarni tanlangan tilga o'tkazish
function applyLanguage() {

    const lang = currentLang || "uz";

    document.documentElement.lang = lang;
    document.title = t("page_title");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        el.textContent = t(el.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    // Dinamik qismlarni qayta chiqarish
    renderProducts(getFilteredProducts());
    renderCart();
}


// Tilni o'rnatish
function setLanguage(lang) {

    currentLang = lang;
    localStorage.setItem("xasanLang", lang);

    applyLanguage();
}


// Til tugmalari (header'dagi UZ / RU)
document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});



// ===================== MAHSULOTLAR =====================

const products = [

    // BIRINCHI TAOMLAR
    { id: 1, nomi: "Kuzacha", nomi_ru: "Кузача", narxi: 0, kategoriya: "birinchi", rasm: "Kuzacha.jpg" },
    { id: 2, nomi: "Shchi", nomi_ru: "Щи", narxi: 0, kategoriya: "birinchi", rasm: "Shchi.jpg" },
    { id: 3, nomi: "Kalla-pocha", nomi_ru: "Калла-поча", narxi: 0, kategoriya: "birinchi", rasm: "Kalla-pocha.jpg" },

    // FIRMA TAOMLARI
    { id: 4, nomi: "Steyk", nomi_ru: "Стейк", narxi: 0, kategoriya: "firma", rasm: "Steyk.jpg" },
    { id: 5, nomi: "Tushyonka", nomi_ru: "Тушёнка", narxi: 0, kategoriya: "firma", rasm: "Tushyonka.jpg" },
    { id: 6, nomi: "Vaguri", nomi_ru: "Вагури", narxi: 0, kategoriya: "firma", rasm: "Vaguri.jpg" },
    // { id: 7, nomi: "Juzha", nomi_ru: "Жужа", narxi: 0, kategoriya: "firma", rasm: "Juzha.jpg" },
    // { id: 8, nomi: "Chuchvara", nomi_ru: "Чучвара", narxi: 0, kategoriya: "firma", rasm: "Chuchvara.jpg" },
    // { id: 9, nomi: "Miz yamay", nomi_ru: "Миз ямай", narxi: 0, kategoriya: "firma", rasm: "Miz yamay.jpg" },

    // SHASHLIKLAR
    // { id: 10, nomi: "Forel", nomi_ru: "Форель", narxi: 0, kategoriya: "shashlik", rasm: "Forel.jpg" },
    // { id: 11, nomi: "Molly baliq", nomi_ru: "Рыба молли", narxi: 0, kategoriya: "shashlik", rasm: "Molly baliq.jpg" },
    { id: 12, nomi: "Qo'y go'shti", nomi_ru: "Баранина", narxi: 0, kategoriya: "shashlik", rasm: "Qo'y go'shti.jpg" },
    { id: 13, nomi: "Mol go'shti", nomi_ru: "Говядина", narxi: 0, kategoriya: "shashlik", rasm: "Mol go'shti.jpg" },
    { id: 14, nomi: "Koreyka", nomi_ru: "Корейка", narxi: 0, kategoriya: "shashlik", rasm: "Koreyka.jpg" },
    { id: 15, nomi: "Dumba", nomi_ru: "Курдюк", narxi: 0, kategoriya: "shashlik", rasm: "Dumba.jpg" },
    { id: 16, nomi: "Tovuq file", nomi_ru: "Куриное филе", narxi: 0, kategoriya: "shashlik", rasm: "Tovuq file.jpg" },
    { id: 17, nomi: "O'rdak shashlik", nomi_ru: "Шашлык из утки", narxi: 0, kategoriya: "shashlik", rasm: "O'rdak shashlik.jpg" },
    { id: 18, nomi: "Jigar", nomi_ru: "Печень", narxi: 0, kategoriya: "shashlik", rasm: "Jigar.jpg" },
    // { id: 19, nomi: "Oq rulet", nomi_ru: "Белый рулет", narxi: 0, kategoriya: "shashlik", rasm: "Oq rulet.jpg" },
    { id: 20, nomi: "Rulet", nomi_ru: "Рулет", narxi: 0, kategoriya: "shashlik", rasm: "Rulet.jpg" },
    { id: 21, nomi: "Napoleon", nomi_ru: "Наполеон", narxi: 0, kategoriya: "shashlik", rasm: "Napoleon.jpg" },
    { id: 22, nomi: "Sabzavotli shashlik", nomi_ru: "Овощной шашлык", narxi: 0, kategoriya: "shashlik", rasm: "Sabzavotli shashlik.jpg" },
    // { id: 23, nomi: "Shampinyon", nomi_ru: "Шампиньоны", narxi: 0, kategoriya: "shashlik", rasm: "Shampinyon.jpg" },
    { id: 24, nomi: "Kartoshka", nomi_ru: "Картофель", narxi: 0, kategoriya: "shashlik", rasm: "Kartoshka.jpg" },
    // { id: 25, nomi: "Cho'g'da non", nomi_ru: "Лепёшка на углях", narxi: 0, kategoriya: "shashlik", rasm: "Cho'g'da non.jpg" },

    // SALATLAR VA GAZAKLAR
    { id: 26, nomi: "Svejiy ", nomi_ru: "Свежи", narxi: 0, kategoriya: "salat", rasm: "Svejiy.jpg" },
    { id: 27, nomi: "Chiroqchi", nomi_ru: "Chiroqchi", narxi: 0, kategoriya: "salat", rasm: "Chiroqchi.jpg" },
    { id: 28, nomi: "Tuzlangan assorti", nomi_ru: "Соленья ассорти", narxi: 0, kategoriya: "salat", rasm: "Tuzlangan assorti.jpg" },
    { id: 29, nomi: "Marinadlangan qo'ziqorin", nomi_ru: "Маринованные грибы", narxi: 0, kategoriya: "salat", rasm: "Marinadlangan qo'ziqorin.jpg" },
    { id: 30, nomi: "Sezar", nomi_ru: "Цезарь", narxi: 0, kategoriya: "salat", rasm: "Sezar.jpg" },
    { id: 31, nomi: "Mujskoy kapriz", nomi_ru: "Мужской каприз", narxi: 0, kategoriya: "salat", rasm: "Mujskoy kapriz.jpg" },
    { id: 32, nomi: "Smak", nomi_ru: "Смак", narxi: 0, kategoriya: "salat", rasm: "Smak.jpg" },
    { id: 33, nomi: "Yaponcha salat", nomi_ru: "Салат по-японски", narxi: 0, kategoriya: "salat", rasm: "Yaponcha salat.jpg" },
    { id: 34, nomi: "Vinegret", nomi_ru: "Винегрет", narxi: 0, kategoriya: "salat", rasm: "Vinegret.jpg" },

    // GARNIRLAR
    { id: 35, nomi: "Kartoshka fri", nomi_ru: "Картофель фри", narxi: 0, kategoriya: "garnir", rasm: "Kartoshka fri.jpg" },
    { id: 36, nomi: "Qishloqcha kartoshka", nomi_ru: "Картофель по-деревенски", narxi: 0, kategoriya: "garnir", rasm: "Qishloqcha kartoshka.jpg" }

];


// Mahsulot nomini tanlangan tilda olish
function productName(item) {
    return (currentLang === "ru" && item.nomi_ru) ? item.nomi_ru : item.nomi;
}


// Narxni so'm / сум ko'rinishida chiqarish
function formatPrice(price) {
    return price.toLocaleString("ru-RU") + " " + t("currency");
}


// Hozirgi tanlangan kategoriya bo'yicha mahsulotlar
let activeCategory = "all";

function getFilteredProducts() {
    if (activeCategory === "all") {
        return products;
    }
    return products.filter((product) => product.kategoriya === activeCategory);
}


// Mahsulot kartochkalarini HTML'ga chiqarish
function renderProducts(list) {

    const menuGrid = document.getElementById("menuGrid");

    menuGrid.innerHTML = list.map((product) => {

        return `
            <div class="food-card">

                <img src="${product.rasm}" alt="${productName(product)}">

                <div class="food-info">

                    <h3>${productName(product)}</h3>

                    <div class="food-bottom">

                        <span class="food-price">
                            ${formatPrice(product.narxi)}
                        </span>

                        <button class="add-cart" onclick="addToCart(${product.id})">
                            ${t("add_btn")}
                        </button>

                    </div>

                </div>

            </div>
        `;

    }).join("");

}


// Kategoriyalarni filtrlash
const categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach((button) => {

    button.addEventListener("click", () => {

        categoryButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        activeCategory = button.dataset.category;

        renderProducts(getFilteredProducts());

    });

});


// ===================== SAVAT =====================

let cart = JSON.parse(localStorage.getItem("xasanCart")) || [];


// Savatdagi mahsulotlar sonini yangilash
function updateCartCount() {

    const cartCount = document.getElementById("cartCount");

    let count = 0;

    cart.forEach((item) => {
        count += item.soni;
    });

    cartCount.textContent = count;
}


// Savatga mahsulot qo'shish
function addToCart(id) {

    const product = products.find((item) => item.id === id);

    const existingProduct = cart.find((item) => item.id === id);

    if (existingProduct) {
        existingProduct.soni++;
    } else {
        cart.push({
            ...product,
            soni: 1
        });
    }

    updateCartCount();
    renderCart();
}


// Savatni ochish
function openCart() {
    document.getElementById("cartOverlay").hidden = false;
}


// Savatni yopish
function closeCart() {
    document.getElementById("cartOverlay").hidden = true;
}


// Savat tugmalarini ishlatish
document.getElementById("openCart").addEventListener("click", openCart);

document.getElementById("closeCart").addEventListener("click", closeCart);


// Savatdagi mahsulotlarni ekranga chiqarish
function renderCart() {

    const cartItems = document.getElementById("cartItems");

    const cartTotal = document.getElementById("cartTotal");

    if (cart.length === 0) {

        cartItems.innerHTML = `<p class="empty-cart">${t("cart_empty")}</p>`;

        cartTotal.textContent = formatPrice(0);

        return;
    }

    cartItems.innerHTML = cart.map((item) => {

        return `
            <div class="cart-product">

                <h3>${productName(item)}</h3>

                <p>${formatPrice(item.narxi)}</p>

                <div class="cart-controls">

                    <button onclick="changeQuantity(${item.id}, -1)">−</button>

                    <span>${item.soni}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>

                    <button onclick="removeFromCart(${item.id})">
                        🗑
                    </button>

                </div>

            </div>
        `;

    }).join("");

    const total = cart.reduce((sum, item) => {
        return sum + item.narxi * item.soni;
    }, 0);

    cartTotal.textContent = formatPrice(total);
}


// Mahsulot sonini oshirish yoki kamaytirish
function changeQuantity(id, amount) {

    const product = cart.find((item) => item.id === id);

    if (!product) return;

    product.soni += amount;

    if (product.soni <= 0) {
        removeFromCart(id);
        return;
    }

    updateCartCount();
    renderCart();
}


// Mahsulotni savatdan butunlay o'chirish
function removeFromCart(id) {

    cart = cart.filter((item) => item.id !== id);

    updateCartCount();
    renderCart();
}


// ===================== BUYURTMA =====================

const orderForm = document.getElementById("orderForm");
const addressGroup = document.getElementById("addressGroup");

const orderMessages = {
    uz: {
        empty: "Savat bo'sh. Avval taom tanlang.",
        name: "Ismingizni kiriting.",
        phone: "Telefon raqamingizni kiriting.",
        address: "Manzilingizni kiriting.",
        error: "Buyurtma yuborilmadi. Qayta urinib ko'ring."
    },
    ru: {
        empty: "Корзина пуста. Сначала выберите блюда.",
        name: "Введите ваше имя.",
        phone: "Введите номер телефона.",
        address: "Введите адрес доставки.",
        error: "Заказ не отправлен. Попробуйте ещё раз."
    }
};


// Yetkazib berish / olib ketish tanlanganda manzil maydonini ko'rsatish yoki yashirish
function toggleAddress() {
    const type = orderForm.querySelector('input[name="deliveryType"]:checked').value;
    addressGroup.hidden = type === "pickup";
}

orderForm.querySelectorAll('input[name="deliveryType"]').forEach((radio) => {
    radio.addEventListener("change", toggleAddress);
});


orderForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const msg = orderMessages[currentLang || "uz"];

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const comment = document.getElementById("orderComment").value.trim();
    const type = orderForm.querySelector('input[name="deliveryType"]:checked').value;

    if (cart.length === 0) return alert(msg.empty);
    if (!name) return alert(msg.name);
    if (!phone) return alert(msg.phone);
    if (type === "delivery" && !address) return alert(msg.address);

    const total = cart.reduce((sum, item) => sum + item.narxi * item.soni, 0);

    const order = {
        name,
        phone,
        type,
        address,
        comment,
        items: cart.map((item) => ({ nomi: item.nomi, soni: item.soni })),
        total: formatPrice(total)
    };

    const submitButton = orderForm.querySelector(".submit-order");
    submitButton.disabled = true;

    try {

        const response = await fetch("/api/order", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(order)
        });

        const result = await response.json();

        if (!response.ok || !result.ok) {
            throw new Error("Order failed");
        }

        cart = [];
        localStorage.removeItem("xasanCart");
        updateCartCount();
        renderCart();
        orderForm.reset();
        toggleAddress();
        closeCart();

        document.getElementById("successModal").hidden = false;

    } catch (error) {

        alert(msg.error);

    } finally {

        submitButton.disabled = false;

    }

});

document.getElementById("successClose").addEventListener("click", () => {
    document.getElementById("successModal").hidden = true;
});


// ===================== BOSHLANISH =====================

updateCartCount();
applyLanguage();

