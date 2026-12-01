const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxBN7Bzxf28TsBndOD82RxmnHbthqAvzY9VzcuHwkxjHpG_CVaLHjEsZpebRD_y8ZV_/exec";

function sendDataToOwner(pageName, questionText, answerText) {
    if (!answerText || answerText.trim() === "") return;
    var formData = new URLSearchParams();
    formData.append("page", pageName);
    formData.append("question", questionText);
    formData.append("answer", answerText);

    fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString()
    })
    .then(() => console.log("Gửi thành công:", pageName))
    .catch(error => console.error("Lỗi gửi:", error));
}

document.addEventListener("DOMContentLoaded", () => {
    const startButton = document.getElementById("startButton");
    if (startButton) {
        startButton.addEventListener("click", () => {
            document.getElementById("page1").classList.add("hidden");
            document.getElementById("pageNewInfo").classList.remove("hidden");
            document.body.classList.add("bg-page2");
        });
    }

    const bindEnter = (inputId, btnId, callback) => {
        const input = document.getElementById(inputId);
        const btn = document.getElementById(btnId);
        if (input && btn) {
            input.addEventListener("input", () => { btn.disabled = input.value.trim() === ""; });
            input.addEventListener("keypress", (e) => {
                if (e.key === "Enter" && input.value.trim() !== "") callback();
            });
        }
    };

    bindEnter("nameInput", "enterBtn2", submitAnswer);
    bindEnter("foodInput", "enterBtn3", submitFoodAnswer);
    bindEnter("drinkInput", "enterBtn4", submitDrinkAnswer);
    bindEnter("sootheInput", "enterBtn6", submitSootheAnswer);
    bindEnter("descInput", "enterBtn10", submitDescAnswer);
    bindEnter("meetCountInput", "enterBtn10_7", submitMeetCountAnswer);
});

/* --- TRANG NHẬP THÔNG TIN --- */
function formatAndCheckDob(input) {
    let v = input.value.replace(/\D/g, '');
    if (v.length > 8) v = v.slice(0, 8);
    if (v.length >= 5) input.value = `${v.slice(0, 2)}/${v.slice(2, 4)}/${v.slice(4)}`;
    else if (v.length >= 3) input.value = `${v.slice(0, 2)}/${v.slice(2)}`;
    else input.value = v;

    checkNewPageInputs();
}

function checkNewPageInputs() {
    const nameVal = document.getElementById("inputFullName").value.trim();
    const dobVal = document.getElementById("inputDob").value.trim();
    const btn = document.getElementById("enterBtnNewInfo");

    const isValid = nameVal !== "" && dobVal.length >= 8;

    btn.disabled = !isValid;
    btn.style.opacity = isValid ? "1" : "0.5";
    btn.style.cursor = isValid ? "pointer" : "not-allowed";
}

function submitNewInfoPage() {
    const nameVal = document.getElementById("inputFullName").value.trim();
    const dobVal = document.getElementById("inputDob").value.trim();
    if (nameVal === "" || dobVal === "") return;

    sendDataToOwner("Trang Nhập Thông Tin", "Họ và tên & Ngày sinh", "Họ tên: " + nameVal + " | Ngày sinh: " + dobVal);

    setTimeout(() => {
        document.getElementById("pageNewInfo").classList.add("hidden");
        document.getElementById("page2").classList.remove("hidden");
    }, 150);
}

/* --- TRANG 2 --- */
function handleYesClick() {
    document.getElementById("yesBtn").classList.add("active-red");
    document.getElementById("noBtn").classList.remove("active-red");
    document.getElementById("resultMessage").classList.add("hidden");
    document.getElementById("nextBtn").classList.add("hidden");
    document.getElementById("inputContainer").classList.remove("hidden");
}

function handleNoClick() {
    document.getElementById("noBtn").classList.add("active-red");
    document.getElementById("yesBtn").classList.remove("active-red");
    document.getElementById("inputContainer").classList.add("hidden");

    const res = document.getElementById("resultMessage");
    res.innerHTML = "Anh tên Hoàng Văn HÒA<br>sinh 21/07/1999<br>Yêu màu đen và yêu cả em :))";
    res.className = "result-message";
    res.classList.remove("hidden");
    document.getElementById("nextBtn").classList.remove("hidden");

    sendDataToOwner("Trang 2", "Xác nhận biết tên", "Không");
}

function submitAnswer() {
    const val = document.getElementById("nameInput").value.trim();
    if (val === "") return;

    const normalizedVal = val.toLowerCase().replace(/\s+/g, ' ');
    const validNames = ["hoàng văn hòa", "hoàng văn hoà"];

    const res = document.getElementById("resultMessage");
    const nextBtn = document.getElementById("nextBtn");

    nextBtn.classList.remove("hidden");

    if (validNames.includes(normalizedVal)) {
        res.innerHTML = "+1 tình yêu ❤️";
        res.className = "result-message text-love";
        res.classList.remove("hidden");

        nextBtn.disabled = false;
        nextBtn.style.opacity = "1";
        nextBtn.style.cursor = "pointer";
    } else {
        res.innerHTML = "-1 tình yêu 💩";
        res.className = "result-message";
        res.classList.remove("hidden");

        nextBtn.disabled = true;
        nextBtn.style.opacity = "0.5";
        nextBtn.style.cursor = "not-allowed";
    }

    sendDataToOwner("Trang 2", "Tên đầy đủ nhập vào", val);
}

function goToNextPage() {
    document.getElementById("page2").classList.add("hidden");
    document.getElementById("page3").classList.remove("hidden");
}

/* --- TRANG 3 --- */
function submitFoodAnswer() {
    const val = document.getElementById("foodInput").value.trim();
    if (val === "") return;

    const res = document.getElementById("resultMessage3");
    res.innerHTML = "Không ngon bằng em :))";
    res.className = "result-message";
    res.classList.remove("hidden");
    document.getElementById("nextBtn3").classList.remove("hidden");

    sendDataToOwner("Trang 3", "Món ăn yêu thích", val);
}

function goToPage4() {
    document.getElementById("page3").classList.add("hidden");
    document.getElementById("page4").classList.remove("hidden");
}

/* --- TRANG 4 --- */
function submitDrinkAnswer() {
    const val = document.getElementById("drinkInput").value.trim();
    if (val === "") return;

    const res = document.getElementById("resultMessage4");
    res.innerHTML = "Không ngon bằng em x2 :))";
    res.className = "result-message";
    res.classList.remove("hidden");
    document.getElementById("nextBtn4").classList.remove("hidden");

    sendDataToOwner("Trang 4", "Đồ uống yêu thích", val);
}

function goToPage5() {
    document.getElementById("page4").classList.add("hidden");
    document.getElementById("page5").classList.remove("hidden");
}

/* --- TRANG 5 --- */
function validateGiftInput(input) {
    input.value = input.value.replace(/[^1-5]/g, '');
    checkGiftInputs();
}

function checkGiftInputs() {
    const inputs = document.querySelectorAll(".gift-rank-input");
    const values = Array.from(inputs).map(i => i.value.trim()).filter(v => v !== "");
    const allFilled = values.length === inputs.length;
    const hasNoDuplicates = new Set(values).size === values.length;
    document.getElementById("enterBtn5").disabled = !(allFilled && hasNoDuplicates);
}

function submitGiftRankAnswer() {
    const inputs = document.querySelectorAll(".gift-rank-input");
    let rankResults = [];
    inputs.forEach(input => {
        rankResults.push(input.getAttribute("data-label") + ": Hạng " + input.value);
    });

    const res = document.getElementById("resultMessage5");
    res.innerHTML = "+1 tình yêu ❤️";
    res.className = "result-message text-love";
    res.classList.remove("hidden");
    document.getElementById("nextBtn5").classList.remove("hidden");

    sendDataToOwner("Trang 5", "Xếp hạng quà", rankResults.join(" | "));
}

function goToPage7() {
    document.getElementById("page5").classList.add("hidden");
    document.getElementById("page7").classList.remove("hidden");
}

/* --- TRANG 7 --- */
let selectedOption7 = "";
function selectOption7(option) {
    selectedOption7 = option;
    document.getElementById("anhBtn7").classList.toggle("active-red", option === 'ANH');
    document.getElementById("anhHoaBtn7").classList.toggle("active-red", option === 'ANH HÒA');
    document.getElementById("enterBtn7").disabled = false;
}

function submitChoice7() {
    if (!selectedOption7) return;
    const res = document.getElementById("resultMessage7");
    res.innerHTML = "Em tính chọn thằng Sơn Tùng chứ gì? Không đơn giản thế đâu :))))";
    res.className = "result-message";
    res.classList.remove("hidden");
    document.getElementById("nextBtn7").classList.remove("hidden");

    sendDataToOwner("Trang 7", "Lựa chọn giữa Anh/Sơn Tùng", selectedOption7);
}

function goToPage10_6() {
    document.getElementById("page7").classList.add("hidden");
    document.getElementById("page10_6").classList.remove("hidden");
}

/* --- TRANG 10_6 (NỒNG NHIỆT / CHẬM DÃI) --- */
let selectedOption10_6 = "";

function selectOption10_6(option) {
    selectedOption10_6 = option;
    document.getElementById("nongNhietBtn10_6").classList.toggle("active-red", option === 'NỒNG NHIỆT');
    document.getElementById("chamDaiBtn10_6").classList.toggle("active-red", option === 'CHẬM DÃI');
    document.getElementById("enterBtn10_6").disabled = false;
}

function submitChoice10_6() {
    if (!selectedOption10_6) return;

    const res = document.getElementById("resultMessage10_6");
    res.innerHTML = "LOVE❤️";
    res.className = "result-message text-love";
    res.classList.remove("hidden");
    document.getElementById("nextBtn10_6").classList.remove("hidden");

    sendDataToOwner("Trang Kiểu Tiếp Xúc", "Chậm dãi hay Nồng nhiệt", selectedOption10_6);
}

function goToPage10_7() {
    document.getElementById("page10_6").classList.add("hidden");
    document.getElementById("page10_7").classList.remove("hidden");
}

/* --- TRANG 10_7 (SỐ LẦN GẶP NHAU TRONG 1 THÁNG) --- */
function submitMeetCountAnswer() {
    const val = document.getElementById("meetCountInput").value.trim();
    if (val === "") return;

    const res = document.getElementById("resultMessage10_7");
    res.innerHTML = "+1 tình yêu❤️";
    res.className = "result-message text-love";
    res.classList.remove("hidden");
    document.getElementById("nextBtn10_7").classList.remove("hidden");

    sendDataToOwner("Trang Số Lần Gặp", "1 tháng gặp nhau mấy lần là đủ?", val);
}

function goToPage9() {
    document.getElementById("page10_7").classList.add("hidden");
    document.getElementById("page9").classList.remove("hidden");
}

/* --- TRANG 9 --- */
let selectedPage9 = { xemPhim: false, diAn: false };
function toggleOption9(type) {
    if (type === 'xemPhim') selectedPage9.xemPhim = !selectedPage9.xemPhim;
    if (type === 'diAn') selectedPage9.diAn = !selectedPage9.diAn;

    document.getElementById("xemPhimBtn9").classList.toggle("active-red", selectedPage9.xemPhim);
    document.getElementById("diAnBtn9").classList.toggle("active-red", selectedPage9.diAn);
    document.getElementById("enterBtn9").disabled = !(selectedPage9.xemPhim && selectedPage9.diAn);
}

function submitChoice9() {
    if (!selectedPage9.xemPhim || !selectedPage9.diAn) return;
    const res = document.getElementById("resultMessage9");
    res.innerHTML = "Trẻ con sẽ chọn 1 và ấn enter<br>Người lớn sẽ chọn cả 2 nhé! 😆";
    res.className = "result-message";
    res.classList.remove("hidden");
    document.getElementById("nextBtn9").classList.remove("hidden");

    sendDataToOwner("Trang 9", "Xem phim / Đi ăn", "Chọn cả 2");
}

function goToPage8() {
    document.getElementById("page9").classList.add("hidden");
    document.getElementById("page8").classList.remove("hidden");
}

/* --- TRANG 8 --- */
let selectedOption8 = "";
function selectOption8(option) {
    selectedOption8 = option;
    document.getElementById("traiBtn8").classList.toggle("active-red", option === 'TRAI');
    document.getElementById("gaiBtn8").classList.toggle("active-red", option === 'GÁI');
    document.getElementById("enterBtn8").disabled = false;
}

function submitChoice8() {
    if (!selectedOption8) return;
    const res = document.getElementById("resultMessage8");
    res.innerHTML = "Với anh chỉ cần bố nó tên HÒA<br>mẹ nó tên TÂM ANH là được!!!!";
    res.className = "result-message";
    res.classList.remove("hidden");
    document.getElementById("nextBtn8").classList.remove("hidden");

    sendDataToOwner("Trang 8", "Giới tính em bé", selectedOption8);
}

function goToPage6() {
    document.getElementById("page8").classList.add("hidden");
    document.getElementById("page6").classList.remove("hidden");
}

/* --- TRANG 6 --- */
function submitSootheAnswer() {
    const val = document.getElementById("sootheInput").value.trim();
    if (val === "") return;

    const res = document.getElementById("resultMessage6");
    res.innerHTML = "Anh đã lưu nó vào tim rồi!❤️";
    res.className = "result-message text-love";
    res.classList.remove("hidden");
    document.getElementById("nextBtn6").classList.remove("hidden");

    sendDataToOwner("Trang 6", "Cách dỗ dành", val);
}

function goToPage10_5() {
    document.getElementById("page6").classList.add("hidden");
    document.getElementById("page10_5").classList.remove("hidden");
}

/* --- TRANG CÃI NHAU (page10_5) --- */
const input10_5 = document.getElementById('input10_5');
const enterBtn10_5 = document.getElementById('enterBtn10_5');
const resultMessage10_5 = document.getElementById('resultMessage10_5');
const nextBtn10_5 = document.getElementById('nextBtn10_5');

if (input10_5) {
    input10_5.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            enterBtn10_5.disabled = false;
            enterBtn10_5.style.opacity = '1';
            enterBtn10_5.style.cursor = 'pointer';
        } else {
            enterBtn10_5.disabled = true;
            enterBtn10_5.style.opacity = '0.5';
            enterBtn10_5.style.cursor = 'not-allowed';
        }
    });
}

function submitAnswer10_5() {
    const val = input10_5.value.trim();
    if (val === "") return;

    input10_5.disabled = true;
    enterBtn10_5.classList.add('hidden');

    resultMessage10_5.classList.remove('hidden');
    resultMessage10_5.innerHTML = "LOADING............";

    setTimeout(() => {
        resultMessage10_5.classList.add('hidden');
        nextBtn10_5.classList.remove('hidden');
    }, 1000);

    sendDataToOwner("Trang Cãi Nhau", "Anh im lặng thì em sẽ làm gì?", val);
}

function goToPage10() {
    document.getElementById("page10_5").classList.add("hidden");
    document.getElementById("page10").classList.remove("hidden");
}

/* --- TRANG 10 --- */
function submitDescAnswer() {
    const val = document.getElementById("descInput").value.trim();
    if (val === "") return;

    const res = document.getElementById("resultMessage10");
    res.innerHTML = "Cảm ơn em!";
    res.className = "result-message";
    res.classList.remove("hidden");
    document.getElementById("nextBtn10").classList.remove("hidden");

    sendDataToOwner("Trang 10", "Cảm nhận về anh", val);
}

function goToPage11() {
    document.getElementById("page10").classList.add("hidden");
    document.getElementById("page11").classList.remove("hidden");
}

/* --- TRANG 11 --- */
function submitPage11() {
    sendDataToOwner("Trang 11", "Thông báo nhận quà", "Quà sẽ được gửi vào lần gặp gần nhất - Trân trọng");

    document.getElementById("page11").classList.add("hidden");
    document.getElementById("page12").classList.remove("hidden");
}

/* --- NÚT THOÁT TRANG 12 --- */
function handleExit() {
    window.location.reload();
}