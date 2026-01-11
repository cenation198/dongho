const units = {
    'hour-tens': 0,
    'hour-ones': 0,
    'minute-tens': 0,
    'minute-ones': 0,
    'second-tens': 0,
    'second-ones': 0
};

function updateDate() {
    const now = new Date();
    const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    const dayName = days[now.getDay()];
    const day = now.getDate();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();
    
    document.getElementById('date').textContent = 
        `${dayName}, ${day} Tháng ${month} Năm ${year}`;
}

function flipTo(unitId, digit) {
    const unit = document.getElementById(unitId);
    const card = unit.querySelector('.flip-card');
    const top = unit.querySelector('.top');
    const bottom = unit.querySelector('.bottom');

    if (units[unitId] === digit) return; // Không lật nếu cùng số

    top.textContent = units[unitId];
    bottom.textContent = digit;

    card.classList.add('flipping');

    setTimeout(() => {
        top.textContent = digit;
        bottom.textContent = digit;
        card.classList.remove('flipping');
        units[unitId] = digit;
    }, 600);
}

function updateClock() {
    const now = new Date();

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const hTens = Math.floor(hours / 10);
    const hOnes = hours % 10;
    const mTens = Math.floor(minutes / 10);
    const mOnes = minutes % 10;
    const sTens = Math.floor(seconds / 10);
    const sOnes = seconds % 10;

    flipTo('hour-tens', hTens);
    flipTo('hour-ones', hOnes);
    flipTo('minute-tens', mTens);
    flipTo('minute-ones', mOnes);
    flipTo('second-tens', sTens);
    flipTo('second-ones', sOnes);
}

// Khởi động đồng hồ
updateDate();
updateClock();
setInterval(() => {
    updateClock();
    updateDate(); // Cập nhật ngày nếu chuyển sang ngày mới
}, 1000);