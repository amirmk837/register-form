const form = document.getElementById("signupForm");
const ageSelect = document.getElementById("age");
const userList = document.getElementById("userList");
const userCount = document.getElementById("userCount");
const searchBtn = document.getElementById("searchBtn");
const searchEmail = document.getElementById("searchEmail");
const downloadJsonBtn = document.getElementById("downloadJson");
const notification = document.getElementById("notification");
const notifText = document.getElementById("notifText");
const progress = document.querySelector(".progress");

let users = [];

// تولید گزینه‌های سن
for (let i = 15; i <= 50; i++) {
  let option = document.createElement("option");
  option.value = i;
  option.textContent = i;
  ageSelect.appendChild(option);
}

// نمایش نوتیفیکیشن با انیمیشن
function showNotification(message) {
  notifText.textContent = message;
  notification.classList.add("show");
  progress.style.width = "100%";

  setTimeout(() => {
    progress.style.transition = "width 3s linear";
    progress.style.width = "0%";
  }, 50);

  setTimeout(() => {
    notification.classList.remove("show");
    progress.style.transition = "none";
    progress.style.width = "100%";
    form.reset(); // فرم ریست شود
  }, 3050);
}

// ثبت فرم
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const fullname = document.getElementById("fullname").value;
  const email = document.getElementById("email").value;
  const age = parseInt(document.getElementById("age").value);
  const job = document.getElementById("job").value;

  if (age < 18) {
    showNotification("❌ سن شما مجاز نیست (حداقل 18 سال).");
    return;
  }

  users.push({ fullname, email, age, job });
  updateUserList(users);
  form.reset();
});

// جستجو
searchBtn.addEventListener("click", function () {
  const query = searchEmail.value.trim();
  if (query === "") {
    updateUserList(users);
  } else {
    const filtered = users.filter((u) => u.email.includes(query));
    updateUserList(filtered);
  }
});

// بروزرسانی لیست کاربران
function updateUserList(list) {
  userList.innerHTML = "";
  list.forEach((u) => {
    let card = document.createElement("div");
    card.classList.add("user-card");

    // نام
    let row1 = document.createElement("div");
    row1.classList.add("user-row");
    row1.innerHTML = `<span class="label">نام:</span><span class="value">${u.fullname}</span>`;

    // ایمیل
    let row2 = document.createElement("div");
    row2.classList.add("user-row");
    row2.innerHTML = `<span class="label">ایمیل:</span><span class="value">${u.email}</span>`;

    // سن
    let row3 = document.createElement("div");
    row3.classList.add("user-row");
    row3.innerHTML = `<span class="label">سن:</span><span class="value">${u.age}</span>`;

    // شغل
    let row4 = document.createElement("div");
    row4.classList.add("user-row");
    row4.innerHTML = `<span class="label">شغل:</span><span class="value">${u.job}</span>`;

    card.appendChild(row1);
    card.appendChild(row2);
    card.appendChild(row3);
    card.appendChild(row4);

    userList.appendChild(card);
  });
  userCount.textContent = `تعداد کاربران: ${list.length}`;
}

// دانلود JSON فقط برای کاربر جستجو شده
downloadJsonBtn.addEventListener("click", function () {
  const query = searchEmail.value.trim();
  let filtered;
  if (query === "") {
    filtered = [];
  } else {
    filtered = users.filter((u) => u.email.includes(query));
  }

  if (filtered.length === 0) {
    showNotification("❌ کاربری با این ایمیل یافت نشد.");
    return;
  }

  const dataStr =
    "data:text/json;charset=utf-8," +
    encodeURIComponent(JSON.stringify(filtered, null, 2));
  const dlAnchor = document.createElement("a");
  dlAnchor.setAttribute("href", dataStr);
  dlAnchor.setAttribute("download", "user.json");
  dlAnchor.click();
});
