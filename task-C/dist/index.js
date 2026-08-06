"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const contactForm = document.getElementById("contactForm");
const name = document.getElementById("name")?.innerText;
const phone = document.getElementById("phone")?.innerText;
const comment = document.getElementById("comment")?.innerText;
const rating1 = document.getElementById("rating-level1");
const rating2 = document.getElementById("rating-level2");
const rating3 = document.getElementById("rating-level3");
const rating4 = document.getElementById("rating-level4");
const rating5 = document.getElementById("rating-level5");
document.body.addEventListener("click", function () {
    rating5?.onclick
        ? rating5.classList.toggle("active")
        : rating4?.onclick
            ? rating4.classList.toggle("active")
            : rating3?.onclick
                ? rating3.classList.toggle("active")
                : rating2?.onclick
                    ? rating2.classList.toggle("active")
                    : rating1?.onclick
                        ? rating1.classList.toggle("active")
                        : null;
});
const handleRating = () => { };
contactForm?.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!name?.trim() || !phone?.trim() || !comment?.trim()) {
        alert("Please fill in the empty fields to continue");
        return;
    }
});
//# sourceMappingURL=index.js.map