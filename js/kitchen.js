const OPEN_HOUR = 10 * 60;
const CLOSE_HOUR = 21 * 60;

export function isKitchenOpen(now = new Date ()){
    const hours = now.getHours();
    const currentTime =hours * 60 + now.getMinutes()
    return currentTime >= OPEN_HOUR && currentTime <= CLOSE_HOUR;
}

export function renderKitchenStatus(badgeEL, now = new Date()){
    if(!badgeEL) return;

    const open = isKitchenOpen(now);

    if(!open) {
        badgeEL.innerHTML = `<span class="status-dot isClosed"></span>
              <span id="kitchenStatusText">Tutup • Buka Pukul ${OPEN_HOUR / 60}:00</span>`;
        return;
    }

    badgeEL.innerHTML = `<span class="status-dot isOpen"></span>
              <span id="kitchenStatusText">Buka • Tutup Pukul ${CLOSE_HOUR /60}:00</span>`
}

export function renderDayStatus(tableEl = document.querySelectorAll('.hours-table tr[data-day]'), now = new Date()){
    if(!tableEl) return;
    const today = now.getDay();
    tableEl.forEach(rows => {
        if(Number(rows.dataset.day) == today){
            rows.classList.add('todayHour')
        }
    })
}