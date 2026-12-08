/* ==========================================================
   Crispy Hub - main script
   Sections: helpers | navigation | lightbox | menu search & sort
   | deal of the day (AJAX) | contact form | enquiry form (AJAX)
   Libraries and sources are referenced in README.md
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initLightbox();
    initMenuFilter();
    initDeal();
    initContactForm();
    initEnquiryForm();
});

/* ---------- Helpers ---------- */
const MAIL_RECIPIENT = "customer.care@crispyhub.example"; // change to your own email to test

function byId(id) { return document.getElementById(id); }
function formatRand(n) { return "R" + Number(n).toFixed(2); }

function todayISO() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

// Shows (or clears) an error under a field. Returns true when there is no error.
function setError(input, message) {
    const out = byId(input.id + "-error");
    if (out) out.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.setAttribute("aria-invalid", message !== "");
    return message === "";
}

function emailOk(value) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value); }

// South African numbers: 0 + 9 digits, or +27 + 9 digits
function phoneOk(value) { return /^(\+27|0)[1-9][0-9]{8}$/.test(value.replace(/[\s-]/g, "")); }

/* ---------- Navigation (mobile menu) ---------- */
function initNav() {
    const button = document.querySelector(".nav-toggle");
    const nav = byId("site-nav");
    if (!button || !nav) return;
    button.addEventListener("click", function () {
        const open = nav.classList.toggle("open");
        button.setAttribute("aria-expanded", open);
    });
}

/* ---------- Lightbox2 options ---------- */
function initLightbox() {
    if (window.lightbox) {
        window.lightbox.option({ wrapAround: true, albumLabel: "Image %1 of %2" });
    }
}

/* ---------- Menu search and sort ---------- */
function initMenuFilter() {
    const search = byId("menu-search");
    const sort = byId("menu-sort");
    const sections = Array.from(document.querySelectorAll("[data-menu-section]"));
    if (!search || sections.length === 0) return;

    const noResults = byId("no-results");
    const original = new Map(sections.map(function (s) {
        return [s, Array.from(s.querySelectorAll(".menu-item"))];
    }));

    function update() {
        const query = search.value.trim().toLowerCase();
        let shown = 0;

        sections.forEach(function (section) {
            const items = original.get(section).slice();
            if (sort.value === "low") items.sort(function (a, b) { return a.dataset.price - b.dataset.price; });
            if (sort.value === "high") items.sort(function (a, b) { return b.dataset.price - a.dataset.price; });

            const grid = section.querySelector(".cards");
            let visible = 0;
            items.forEach(function (item) {
                const match = item.textContent.toLowerCase().includes(query);
                item.hidden = !match;
                if (match) visible++;
                grid.appendChild(item); // re-append in the chosen order
            });
            section.hidden = visible === 0;
            shown += visible;
        });

        noResults.hidden = shown > 0;
    }

    search.addEventListener("input", update);
    sort.addEventListener("change", update);
}

/* ---------- Deal of the day: loaded with AJAX (fetch) ---------- */
function initDeal() {
    const box = byId("deal-of-the-day");
    if (!box) return;

    fetch("data/products.json")
        .then(function (response) {
            if (!response.ok) throw new Error("Could not load products");
            return response.json();
        })
        .then(function (products) {
            const deals = products.filter(function (p) { return p.category === "Promotions"; });
            const deal = deals[new Date().getDay() % deals.length];

            box.innerHTML = "";
            const img = document.createElement("img");
            img.src = deal.image;
            img.alt = deal.name;
            const title = document.createElement("h3");
            title.textContent = deal.name;
            const text = document.createElement("p");
            text.textContent = deal.description;
            const price = document.createElement("p");
            price.className = "price";
            price.textContent = formatRand(deal.price);
            const link = document.createElement("a");
            link.className = "btn btn-primary";
            link.href = "enquiries.html?product=" + deal.id;
            link.textContent = "Enquire about this deal";
            box.append(img, title, text, price, link);
        })
        .catch(function () {
            box.closest("section").hidden = true; // hide the section if the data cannot load
        });
}

/* ---------- Contact form: validate, then build an email ---------- */
function initContactForm() {
    const form = byId("contact-form");
    if (!form) return;
    const result = byId("contact-result");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = byId("contact-name");
        const email = byId("contact-email");
        const phone = byId("contact-phone");
        const topic = byId("contact-topic");
        const message = byId("contact-message");

        const valid = [
            setError(name, name.value.trim().length < 2 ? "Please enter your full name." : ""),
            setError(email, emailOk(email.value.trim()) ? "" : "Enter a valid email address, e.g. name@example.com."),
            setError(phone, phoneOk(phone.value) ? "" : "Enter a South African number, e.g. 082 123 4567."),
            setError(topic, topic.value ? "" : "Please choose a message type."),
            setError(message, message.value.trim().length < 10
                ? "Your message must be at least 10 characters."
                : (message.value.length > 1000 ? "Please keep your message under 1000 characters." : ""))
        ].every(Boolean);

        if (!valid) {
            result.textContent = "Please fix the highlighted fields and try again.";
            return;
        }

        const body = "Name: " + name.value.trim() + "\n" +
            "Email: " + email.value.trim() + "\n" +
            "Phone: " + phone.value.trim() + "\n" +
            "Type: " + topic.value + "\n\n" +
            message.value.trim();
        const href = "mailto:" + MAIL_RECIPIENT +
            "?subject=" + encodeURIComponent("Crispy Hub - " + topic.value) +
            "&body=" + encodeURIComponent(body);

        result.textContent = "";
        const intro = document.createElement("p");
        intro.textContent = "Your message is ready. Review it, then press the button to send it from your email app.";
        const preview = document.createElement("pre");
        preview.textContent = body;
        const send = document.createElement("a");
        send.className = "btn btn-primary";
        send.href = href;
        send.textContent = "Send email";
        result.append(intro, preview, send);
    });
}

/* ---------- Enquiry form: validate, then check price with AJAX ---------- */
function initEnquiryForm() {
    const form = byId("enquiry-form");
    if (!form) return;
    const result = byId("enquiry-result");
    const product = byId("enq-product");
    const date = byId("enq-date");

    date.min = todayISO();

    // Pre-select a product when arriving from an "Enquire" button (enquiries.html?product=...)
    const wanted = new URLSearchParams(window.location.search).get("product");
    if (wanted && Array.from(product.options).some(function (o) { return o.value === wanted; })) {
        product.value = wanted;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = byId("enq-name");
        const email = byId("enq-email");
        const phone = byId("enq-phone");
        const type = byId("enq-type");
        const qty = byId("enq-qty");
        const store = byId("enq-store");
        const quantity = Number(qty.value);

        const valid = [
            setError(name, name.value.trim().length < 2 ? "Please enter your full name." : ""),
            setError(email, emailOk(email.value.trim()) ? "" : "Enter a valid email address, e.g. name@example.com."),
            setError(phone, phoneOk(phone.value) ? "" : "Enter a South African number, e.g. 082 123 4567."),
            setError(type, type.value ? "" : "Please choose an enquiry type."),
            setError(product, product.value ? "" : "Please choose a product."),
            setError(qty, Number.isInteger(quantity) && quantity >= 1 && quantity <= 100 ? "" : "Enter a quantity from 1 to 100."),
            setError(store, store.value ? "" : "Please choose a store."),
            setError(date, date.value && date.value >= todayISO() ? "" : "Choose today's date or a date in the future.")
        ].every(Boolean);

        if (!valid) {
            result.textContent = "Please fix the highlighted fields and try again.";
            return;
        }

        result.textContent = "Checking price and availability...";

        fetch("data/products.json")
            .then(function (response) {
                if (!response.ok) throw new Error("Could not load products");
                return response.json();
            })
            .then(function (list) {
                return list.find(function (p) { return p.id === product.value; });
            })
            .catch(function () { return null; }) // fall back to the price stored in the form
            .then(function (item) {
                const fallbackPrice = Number(product.selectedOptions[0].dataset.price);
                const unitPrice = item ? item.price : fallbackPrice;
                const total = unitPrice * quantity;
                const storeName = store.selectedOptions[0].textContent;
                const productName = product.selectedOptions[0].textContent.split(" - ")[0];

                let text = "Thank you, " + name.value.trim() + ".\n" +
                    quantity + " x " + productName + " = " + formatRand(total) + " (estimate, " + formatRand(unitPrice) + " each).\n";

                if (item && item.available) {
                    text += "Availability: in stock at " + storeName + " on " + date.value + ".\n";
                } else {
                    text += "Availability: " + storeName + " will confirm by email or phone.\n";
                }
                if (quantity > 20) {
                    text += "Large orders need 24 hours' notice.\n";
                }
                text += "No payment has been taken. This is only an estimate.";

                result.textContent = text;
            });
    });
}
