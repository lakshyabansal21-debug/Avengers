const heroData = {
    ironman: { name: "TONY STARK", color: "#ff4d4d", img: "avengers/iron man.png", quote: "I am Iron Man.", power: "95%", intel: "105%", desc: "Genius, billionaire, playboy, philanthropist. Inventor of the Iron Man armor." },
    cap: { name: "STEVE ROGERS", color: "#4d94ff", img: "avengers/captain america.png", quote: "I can do this all day.", power: "85%", intel: "80%", desc: "Recipient of the Super-Soldier serum and World War II hero." },
    thor: { name: "THOR ODINSON", color: "#d9f4faff", img: "avengers/thor.png", quote: "Bring me Thanos!", power: "101%", intel: "75%", desc: "The God of Thunder, former King of Asgard and a founding member of the Avengers." },
    hulk: { name: "BRUCE BANNER", color: "#4bff4b", img: "avengers/hulk.png", quote: "I'm always angry.", power: "100%", intel: "98%", desc: "A brilliant scientist who transforms into a giant, green-skinned monster." },
    widow: { name: "NATASHA ROMANOFF", color: "#b30000", img: "avengers/Black Widow.png", quote: "I’m done running from my past.", power: "75%", intel: "90%", desc: "A world-class spy and assassin, and a former KGB agent." },
    hawkeye: { name: "CLINT BARTON", color: "#800080", img: "avengers/hawkeye.png", quote: "The city is flying and I have a bow and arrow.", power: "70%", intel: "85%", desc: "The world's greatest marksman and a master of the bow and arrow." },
};

const heroNavItems = document.querySelectorAll('.nav-item');
const heroIndicator = document.querySelector('.indicator');

heroNavItems.forEach(item => {
    item.addEventListener('click', () => {

        heroNavItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

        const heroKey = item.getAttribute('data-hero');
        const data = heroData[heroKey];

        document.documentElement.style.setProperty('--glow-color', data.color);
        
        document.getElementById('hero-img').src = data.img;
        document.getElementById('hero-name').innerText = data.name;
        document.getElementById('hero-quote').innerText = data.quote;
        document.getElementById('hero-desc').innerText = data.desc;

        document.getElementById('power-bar').style.width = data.power;
        document.getElementById('intel-bar').style.width = data.intel;
    });
});

window.onload = () => {
    const firstHero = document.querySelector('.nav-item');
};
