function updateClock() {
    const now = new Date();
    let day = now.getDay().toString().padStart(2, '0');
    let hours = now.getHours().toString().padStart(2, '0');
    let minutes = now.getMinutes().toString().padStart(2, '0');
    let seconds = now.getSeconds().toString().padStart(2, '0');

    document.getElementById("clock").textContent = `${day}:${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock, 1000);
updateClock(); 

document.addEventListener('keydown', function(e) {
    if (e.key === "F12" || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
        e.preventDefault();
    }
});
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
});
