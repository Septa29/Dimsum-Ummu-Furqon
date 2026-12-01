const OPEN_HOUR = 10;
const CLOSE_HOUR = 21;

export function isKitchenOpen(now = new Date ()){
    const hours = now.getHours();
    return hours >= OPEN_HOUR && hours <= CLOSE_HOUR;
}

export function renderKitchenStatus(badgeEL, now = new Date()){
    if(!badgeEL) return;

    const open = isKitchenOpen(now);
    if(!open) {
        badgeEL.innerHTML = `<span class="status-dot isClose"></span>
              <span id="kitchenStatusText">Tutup • Buka Pukul ${OPEN_HOUR}:00</span>`;
        return;
    }

    badgeEL.innerHTML = `<span class="status-dot isOpen"></span>
              <span id="kitchenStatusText">Buka • Tutup Pukul ${CLOSE_HOUR}:00</span>`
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