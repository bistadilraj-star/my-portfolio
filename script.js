// Initialize AOS
AOS.init({ duration: 1000, once: true });

function updateSite() {
    const now = new Date();

    // 1. Clocks
    const nepalOptions = { timeZone: 'Asia/Kathmandu', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const nepalTime = new Intl.DateTimeFormat('en-GB', nepalOptions).format(now);

    const localOptions = { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const localTime = new Intl.DateTimeFormat('en-GB', localOptions).format(now);

    document.getElementById('nepal-time').textContent = nepalTime;
    document.getElementById('user-time').textContent = localTime;

    // 2. light ko Theme Logic
    // 6 AM (6) to 5:59 PM (17) -> light
    // 6 PM (18) to 5:59 AM (5) -> dark
    const hour = now.getHours();
    const isDark = (hour >= 18 || hour < 6);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
}

// live clock ko code refresh every second 
setInterval(updateSite, 1000);
updateSite();

// Form alert
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you, Dilraj will get back to you soon!');
});