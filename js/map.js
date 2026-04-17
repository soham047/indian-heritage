// Interactive Heritage Map using Leaflet + OpenStreetMap

const heritageSites = [
    { name: 'Taj Mahal', lat: 27.1751, lng: 78.0421, state: 'Uttar Pradesh', type: 'monument', year: '1653', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/400px-Taj_Mahal_%28Edited%29.jpeg', desc: 'Ivory-white marble mausoleum built by Shah Jahan for his wife Mumtaz Mahal. UNESCO World Heritage Site (1983).' },
    { name: 'Red Fort', lat: 28.6562, lng: 77.2410, state: 'Delhi', type: 'fort', year: '1648', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Delhi_Red_Fort_01.jpg/400px-Delhi_Red_Fort_01.jpg', desc: 'Historic fort of red sandstone built by Shah Jahan. The Prime Minister hoists the national flag here every Independence Day.' },
    { name: 'Qutb Minar', lat: 28.5244, lng: 77.1855, state: 'Delhi', type: 'monument', year: '1193', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Qutub_Minar_mausoleum.jpg/400px-Qutub_Minar_mausoleum.jpg', desc: 'The tallest brick minaret in the world at 73m. Started by Qutb-ud-din Aibak, completed by Iltutmish.' },
    { name: 'Ajanta Caves', lat: 20.5519, lng: 75.7033, state: 'Maharashtra', type: 'cave', year: '200 BCE', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Ajanta_Panaromic_view_of_Caves_from_view_point.jpg/400px-Ajanta_Panaromic_view_of_Caves_from_view_point.jpg', desc: '30 rock-cut Buddhist cave monuments with exquisite murals and sculptures — a masterpiece of Buddhist religious art.' },
    { name: 'Ellora Caves', lat: 20.0269, lng: 75.1795, state: 'Maharashtra', type: 'cave', year: '600 CE', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Kailasha_temple_at_ellora.JPG/400px-Kailasha_temple_at_ellora.JPG', desc: '34 monasteries and temples carved into cliffs — Buddhist, Hindu and Jain — including the spectacular Kailasa Temple.' },
    { name: 'Khajuraho Temples', lat: 24.8318, lng: 79.9199, state: 'Madhya Pradesh', type: 'temple', year: '950 CE', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Khajuraho_-_Kandariya_Mahadeo_Temple.jpg/400px-Khajuraho_-_Kandariya_Mahadeo_Temple.jpg', desc: 'Group of Hindu and Jain temples famous for their intricate nagara-style architecture and sculptures.' },
    { name: 'Hawa Mahal', lat: 26.9239, lng: 75.8267, state: 'Rajasthan', type: 'monument', year: '1799', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Hawa_Mahal_on_the_intersection.jpg/400px-Hawa_Mahal_on_the_intersection.jpg', desc: 'The "Palace of Winds" — pink sandstone palace with 953 windows, built so royal ladies could observe street life.' },
    { name: 'Meenakshi Temple', lat: 9.9195, lng: 78.1193, state: 'Tamil Nadu', type: 'temple', year: '1623', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Meenakshi_temple_%283%29.jpg/400px-Meenakshi_temple_%283%29.jpg', desc: 'Historic Hindu temple with 14 towering gopurams covered in over 33,000 colourful sculpted figures.' },
    { name: 'Konark Sun Temple', lat: 19.8876, lng: 86.0945, state: 'Odisha', type: 'temple', year: '1250', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Konarka_Temple.jpg/400px-Konarka_Temple.jpg', desc: 'Massive 13th-century temple shaped like a giant chariot with 24 wheels. UNESCO World Heritage Site (1984).' },
    { name: 'Hampi (Vijayanagara)', lat: 15.3350, lng: 76.4600, state: 'Karnataka', type: 'monument', year: '1336', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Hampi_virupaksha_temple.jpg/400px-Hampi_virupaksha_temple.jpg', desc: 'Ruins of the Vijayanagara Empire\'s capital — a royal city of stunning temples, palaces, and markets.' },
    { name: 'Mysore Palace', lat: 12.3051, lng: 76.6551, state: 'Karnataka', type: 'monument', year: '1912', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Mysore_Palace_Morning.jpg/400px-Mysore_Palace_Morning.jpg', desc: 'Official residence of the Wadiyar dynasty. The Indo-Saracenic palace lights up with 97,000 bulbs on Sundays.' },
    { name: 'Charminar', lat: 17.3616, lng: 78.4747, state: 'Telangana', type: 'monument', year: '1591', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Charminar_Pride_of_Hyderabad.jpg/400px-Charminar_Pride_of_Hyderabad.jpg', desc: 'Iconic monument and mosque built by Muhammad Quli Qutb Shah — the pride of Hyderabad.' },
    { name: 'Golden Temple', lat: 31.6200, lng: 74.8765, state: 'Punjab', type: 'temple', year: '1604', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Harmandir_Sahib_%28Golden_Temple%29.jpg/400px-Harmandir_Sahib_%28Golden_Temple%29.jpg', desc: 'Harmandir Sahib — the holiest Gurdwara of Sikhism. Serves free meals to 100,000+ people daily.' },
    { name: 'Amer Fort', lat: 26.9855, lng: 75.8513, state: 'Rajasthan', type: 'fort', year: '1592', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Amber_Fort_-_1.jpg/400px-Amber_Fort_-_1.jpg', desc: 'Majestic Rajput fort-palace built by Raja Man Singh I. Known for its artistic Hindu-style elements.' },
    { name: 'Mehrangarh Fort', lat: 26.2979, lng: 73.0193, state: 'Rajasthan', type: 'fort', year: '1459', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Jodhpur-Mehrangarh-Fort.jpg/400px-Jodhpur-Mehrangarh-Fort.jpg', desc: 'One of the largest forts in India, rising 400ft above Jodhpur on a rocky hill. Still owned by the Rathore family.' },
    { name: 'Fatehpur Sikri', lat: 27.0937, lng: 77.6610, state: 'Uttar Pradesh', type: 'monument', year: '1571', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Fatehpur_Sikri_-_Buland_Darwaza.jpg/400px-Fatehpur_Sikri_-_Buland_Darwaza.jpg', desc: 'Akbar\'s short-lived capital — a stunning red sandstone city featuring the Buland Darwaza, tallest gateway in the world.' },
    { name: 'Sanchi Stupa', lat: 23.4793, lng: 77.7398, state: 'Madhya Pradesh', type: 'monument', year: '300 BCE', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Sanchi2.jpg/400px-Sanchi2.jpg', desc: 'One of the oldest stone structures in India, commissioned by Emperor Ashoka. Contains relics of the Buddha.' },
    { name: 'Elephanta Caves', lat: 18.9633, lng: 72.9315, state: 'Maharashtra', type: 'cave', year: '500 CE', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Elephanta_Caves_-_Trimurti.jpg/400px-Elephanta_Caves_-_Trimurti.jpg', desc: 'Rock-cut cave temples on Elephanta Island, Mumbai — famous for the 20-foot Trimurti sculpture of Shiva.' },
    { name: 'Kedarnath Temple', lat: 30.7346, lng: 79.0669, state: 'Uttarakhand', type: 'temple', year: '8th century', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Kedarnath_Temple_in_winter.jpg/400px-Kedarnath_Temple_in_winter.jpg', desc: 'Sacred Hindu temple dedicated to Lord Shiva — one of the 12 Jyotirlingas, situated at 3,583m in the Himalayas.' },
    { name: 'Gateway of India', lat: 18.9220, lng: 72.8347, state: 'Maharashtra', type: 'monument', year: '1924', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Mumbai_03-2016_30_Gateway_of_India.jpg/400px-Mumbai_03-2016_30_Gateway_of_India.jpg', desc: 'Arch-monument built to commemorate the visit of King George V. The last British troops left India through this gateway in 1948.' },
    { name: 'Victoria Memorial', lat: 22.5448, lng: 88.3426, state: 'West Bengal', type: 'monument', year: '1921', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Victoria_Memorial_situated_in_Kolkata.jpg/400px-Victoria_Memorial_situated_in_Kolkata.jpg', desc: 'Grand marble building dedicated to Queen Victoria — now a museum with 28,000+ artefacts of British India.' }
];

const typeColors = {
    monument: '#f5576c',
    temple: '#fea564',
    fort: '#764ba2',
    cave: '#11998e'
};

const typeIcons = {
    monument: 'fa-monument',
    temple: 'fa-gopuram',
    fort: 'fa-chess-rook',
    cave: 'fa-mountain'
};

// Initialize map centered on India
const map = L.map('indiaMap', {
    center: [22.5, 80.5],
    zoom: 5,
    minZoom: 4,
    maxZoom: 12,
    scrollWheelZoom: false
});

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 18
}).addTo(map);

// Enable scroll zoom on click (prevents accidental zoom while scrolling page)
map.on('click', () => map.scrollWheelZoom.enable());
map.on('mouseout', () => map.scrollWheelZoom.disable());

const markers = [];

function createMarker(site) {
    const icon = L.divIcon({
        className: 'custom-map-marker',
        html: `<div class="marker-pin" style="background:${typeColors[site.type]}"><i class="fas ${typeIcons[site.type]}"></i></div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 36]
    });

    const marker = L.marker([site.lat, site.lng], { icon }).addTo(map);
    marker.siteData = site;

    marker.on('click', () => {
        showSiteInfo(site);
        map.flyTo([site.lat, site.lng], 7, { duration: 0.8 });
    });

    marker.bindTooltip(site.name, { direction: 'top', offset: [0, -30] });
    markers.push(marker);
    return marker;
}

function showSiteInfo(site) {
    const panel = document.getElementById('stateInfoPanel');
    panel.innerHTML = `
        <div class="state-info-content">
            <img src="${site.img}" alt="${site.name}" class="state-info-img" loading="lazy">
            <div class="state-info-body">
                <span class="state-info-type" style="background:${typeColors[site.type]}">
                    <i class="fas ${typeIcons[site.type]}"></i> ${site.type}
                </span>
                <h3>${site.name}</h3>
                <p class="text-muted mb-2"><i class="fas fa-map-marker-alt"></i> ${site.state} &middot; <i class="fas fa-calendar"></i> ${site.year}</p>
                <p>${site.desc}</p>
                <a href="monuments.html" class="btn btn-sm btn-primary">Explore more monuments</a>
            </div>
        </div>
    `;
}

// Add all markers
heritageSites.forEach(createMarker);

// Filter buttons
document.querySelectorAll('.map-filter').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.map-filter').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const type = btn.dataset.type;

        markers.forEach(m => {
            if (type === 'all' || m.siteData.type === type) {
                m.addTo(map);
            } else {
                map.removeLayer(m);
            }
        });
    });
});
