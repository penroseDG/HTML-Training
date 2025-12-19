const username = document.querySelector(".username");
const time_zone = document.querySelector(".timezone");
const website = document.querySelector(".website");
const phone = document.querySelector(".phone");
const form = document.querySelector("form");
const clearBtn = document.querySelector(".clear");
const result = document.querySelector(".abcd");
const getErr = (input) => {
    return input.closest(".field").querySelector(".err");
};

const validate = (input) => {
    const err = getErr(input);
    input.addEventListener("input", () => {
        err.style.display = input.value.trim() === "" ? "block" : "none";
    });
};

[username, time_zone, website, phone].forEach(validate);
form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;
    [username, time_zone, website, phone].forEach((input) => {
        const err = getErr(input);
        if (input.value.trim() === "") {
            err.style.display = "block";
            isValid = false;
        } else {
            err.style.display = "none";
        }
    });
    if (!isValid) return;
    result.innerHTML = `
    <p>Name : ${username.value}</p>
    <p>Time-zone : ${time_zone.value}</p>
    <p>Website : ${website.value}</p>
    <p>Phone : ${phone.value}</p>
  `;
});

clearBtn.addEventListener("click", (e) => {
    e.preventDefault();

    [username, time_zone, website, phone].forEach((input) => {
        input.value = "";
        getErr(input).style.display = "none";
    });

    result.innerHTML = `
    <p>Name : </p>
    <p>Time-zone : </p>
    <p>Website : </p>
    <p>Phone : </p>
  `;
});
