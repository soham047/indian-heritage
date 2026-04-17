// Flashcard data and interactions
const flashcardData = [
    // Ancient
    { cat: 'ancient', q: 'Who was the founder of the Mauryan Empire?', a: 'Chandragupta Maurya (322 BCE), guided by his advisor Chanakya (Kautilya).' },
    { cat: 'ancient', q: 'What is the Arthashastra?', a: 'A treatise on statecraft, economics, and military strategy written by Chanakya around the 4th century BCE.' },
    { cat: 'ancient', q: 'When did the Indus Valley Civilization flourish?', a: 'From approximately 2600 BCE to 1900 BCE in the Indus and Saraswati river basins.' },
    { cat: 'ancient', q: 'What are the four Vedas?', a: 'Rig Veda, Sama Veda, Yajur Veda, and Atharva Veda — the oldest Hindu scriptures.' },
    { cat: 'ancient', q: 'Who composed the epic Mahabharata?', a: 'Sage Vyasa is traditionally credited as the composer. It contains over 100,000 verses.' },
    { cat: 'ancient', q: 'What was the Gupta Age called?', a: 'The "Golden Age of India" (320–550 CE) — a period of great advances in science, mathematics, literature and art.' },
    { cat: 'ancient', q: 'Who wrote the play Shakuntala?', a: 'Kalidasa, the greatest poet-dramatist of Sanskrit literature, during the Gupta period.' },
    { cat: 'ancient', q: 'Which ancient Indian taught "ahimsa" (non-violence)?', a: 'Mahavira, the 24th Tirthankara of Jainism, around 6th century BCE.' },
    { cat: 'ancient', q: 'What was Nalanda?', a: 'A major Buddhist monastic university in Bihar (5th–12th century CE) that attracted scholars from across Asia.' },
    { cat: 'ancient', q: 'Who was Chanakya?', a: 'Ancient Indian teacher, philosopher, economist and royal advisor — author of the Arthashastra.' },

    // Medieval
    { cat: 'medieval', q: 'Who founded the Mughal Empire in India?', a: 'Babur, in 1526 CE, after defeating Ibrahim Lodi at the First Battle of Panipat.' },
    { cat: 'medieval', q: 'Which Mughal emperor built the Taj Mahal?', a: 'Shah Jahan, between 1632–1653 CE, in memory of his wife Mumtaz Mahal.' },
    { cat: 'medieval', q: 'What was the Delhi Sultanate?', a: 'A series of five Muslim dynasties that ruled north India from 1206 to 1526 CE.' },
    { cat: 'medieval', q: 'Who was Razia Sultana?', a: 'The first and only female ruler of the Delhi Sultanate (1236–1240), daughter of Iltutmish.' },
    { cat: 'medieval', q: 'Who founded the Vijayanagara Empire?', a: 'Harihara I and Bukka Raya I in 1336 CE — a powerful Hindu empire in South India.' },
    { cat: 'medieval', q: 'Which Mughal emperor abolished the jizya tax?', a: 'Akbar, as part of his policy of religious tolerance.' },
    { cat: 'medieval', q: 'Who was Shivaji?', a: 'Founder of the Maratha Empire (1674). A legendary warrior-king known for guerrilla warfare.' },
    { cat: 'medieval', q: 'What was Din-i-Ilahi?', a: 'A syncretic religion founded by Akbar in 1582, blending Islam, Hinduism, and Zoroastrianism.' },
    { cat: 'medieval', q: 'Who built the Qutb Minar?', a: 'Qutb-ud-din Aibak began construction in 1193 CE; completed by Iltutmish — tallest brick minaret in the world.' },
    { cat: 'medieval', q: 'What was the Bhakti Movement?', a: 'A devotional spiritual movement (7th–17th century) emphasizing love and devotion to a personal god, open to all castes.' },

    // Modern
    { cat: 'modern', q: 'When did India gain independence?', a: '15 August 1947, from British colonial rule after nearly 200 years.' },
    { cat: 'modern', q: 'Who was the first Prime Minister of India?', a: 'Jawaharlal Nehru, who served from 1947 to 1964.' },
    { cat: 'modern', q: 'When was the Indian Constitution adopted?', a: '26 January 1950 — celebrated annually as Republic Day.' },
    { cat: 'modern', q: 'Who led the Salt March of 1930?', a: 'Mahatma Gandhi — a 24-day, 240-mile march to Dandi, Gujarat, to protest the British salt monopoly.' },
    { cat: 'modern', q: 'What was the Quit India Movement?', a: 'A mass civil disobedience movement launched by Gandhi in August 1942 demanding immediate British withdrawal.' },
    { cat: 'modern', q: 'Who wrote India\'s national anthem?', a: 'Rabindranath Tagore, who also wrote Bangladesh\'s national anthem and won the 1913 Nobel Prize in Literature.' },
    { cat: 'modern', q: 'Who was Subhas Chandra Bose?', a: 'Leader of the Indian National Army (INA); founded Azad Hind Government; coined "Give me blood, I will give you freedom."' },
    { cat: 'modern', q: 'Who drafted the Indian Constitution?', a: 'Dr. B. R. Ambedkar chaired the drafting committee; the Constitution is the longest written constitution in the world.' },
    { cat: 'modern', q: 'When was the Jallianwala Bagh massacre?', a: '13 April 1919, Amritsar — British troops under General Dyer fired on unarmed civilians, killing hundreds.' },
    { cat: 'modern', q: 'Who was known as the "Iron Man of India"?', a: 'Sardar Vallabhbhai Patel, credited with integrating 562 princely states into the Indian Union.' },

    // Culture
    { cat: 'culture', q: 'What are the classical dance forms of India?', a: 'Eight forms: Bharatanatyam, Kathak, Kathakali, Kuchipudi, Manipuri, Mohiniyattam, Odissi, and Sattriya.' },
    { cat: 'culture', q: 'What is Carnatic music?', a: 'The classical music tradition of South India, focused on devotional compositions and intricate rhythmic patterns.' },
    { cat: 'culture', q: 'What is Hindustani music?', a: 'The classical music of North India, characterized by ragas, talas, and the traditions of dhrupad and khayal.' },
    { cat: 'culture', q: 'What is a raga?', a: 'A melodic framework in Indian classical music — a set of notes with specific rules for ascending and descending.' },
    { cat: 'culture', q: 'What is Madhubani painting?', a: 'Traditional folk art from Bihar, characterized by intricate geometric patterns and scenes from Hindu mythology.' },
    { cat: 'culture', q: 'What is the Natyashastra?', a: 'Ancient treatise on performing arts by Bharata Muni (200 BCE–200 CE) — covers dance, drama, and music.' },
    { cat: 'culture', q: 'What is Warli painting?', a: 'A tribal art form from Maharashtra using simple geometric shapes — circles, triangles, and squares.' },
    { cat: 'culture', q: 'What is Yakshagana?', a: 'A traditional theatre form from Karnataka combining dance, music, costume, and mythological storytelling.' },

    // Philosophy
    { cat: 'philosophy', q: 'What are the six schools of Hindu philosophy?', a: 'Nyaya, Vaisheshika, Samkhya, Yoga, Mimamsa, and Vedanta — the six "Astika" darshanas.' },
    { cat: 'philosophy', q: 'What is the Bhagavad Gita?', a: 'A 700-verse Hindu scripture, part of the Mahabharata, containing a dialogue between Krishna and Arjuna.' },
    { cat: 'philosophy', q: 'What is Advaita Vedanta?', a: 'Non-dualism — the philosophy of Adi Shankaracharya (788–820 CE) teaching that Atman and Brahman are one.' },
    { cat: 'philosophy', q: 'What are the Four Noble Truths of Buddhism?', a: 'Dukkha (suffering exists), Samudaya (cause), Nirodha (end), Magga (the path to end suffering).' },
    { cat: 'philosophy', q: 'What is Ahimsa?', a: 'The principle of non-violence — central to Jainism, Buddhism, and Hinduism; popularized globally by Gandhi.' },
    { cat: 'philosophy', q: 'Who was Adi Shankaracharya?', a: '8th-century philosopher who consolidated Advaita Vedanta and founded four monastic centers across India.' },
    { cat: 'philosophy', q: 'What are the Upanishads?', a: 'Late Vedic philosophical texts (800–500 BCE) exploring the nature of reality, self, and ultimate truth.' },
    { cat: 'philosophy', q: 'What is Karma?', a: 'The law of cause and effect — actions in this life shape future experiences; central to Hindu, Buddhist, and Jain thought.' },

    // Science
    { cat: 'science', q: 'Who invented the concept of zero?', a: 'Brahmagupta (628 CE) was the first to formalize zero as a number with mathematical rules.' },
    { cat: 'science', q: 'What did Aryabhata calculate?', a: 'Earth\'s rotation, accurate value of Pi (π ≈ 3.1416), and astronomical calculations — in 499 CE.' },
    { cat: 'science', q: 'Who is the "Father of Surgery"?', a: 'Sushruta (600 BCE) — documented 300+ surgical procedures and 120 instruments in the Sushruta Samhita.' },
    { cat: 'science', q: 'What is Ayurveda?', a: 'The ancient Indian system of holistic medicine, over 3,000 years old — based on balancing body, mind, and spirit.' },
    { cat: 'science', q: 'What is remarkable about the Iron Pillar of Delhi?', a: 'Built in 402 CE, it has stood for over 1,600 years without rusting — a testament to ancient Indian metallurgy.' },
    { cat: 'science', q: 'Who was Bhaskara II?', a: '12th-century mathematician who made advances in calculus 500 years before Newton and Leibniz.' },
    { cat: 'science', q: 'What is the Kerala School of Mathematics?', a: 'A 14th–16th century school that developed infinite series and calculus concepts before Europe.' },
    { cat: 'science', q: 'Who was Varahamihira?', a: '6th-century polymath — author of Brihat Samhita covering astronomy, astrology, geography, and more.' }
];

let currentFilter = 'all';
let displayedCards = [...flashcardData];

const catIcons = {
    ancient: 'fa-scroll',
    medieval: 'fa-chess-rook',
    modern: 'fa-flag',
    culture: 'fa-palette',
    philosophy: 'fa-lightbulb',
    science: 'fa-microscope'
};

const catColors = {
    ancient: '#667eea',
    medieval: '#764ba2',
    modern: '#f5576c',
    culture: '#f093fb',
    philosophy: '#11998e',
    science: '#fee140'
};

function renderCards() {
    const grid = document.getElementById('flashcardGrid');
    const count = document.getElementById('cardCount');
    grid.innerHTML = '';

    const filtered = currentFilter === 'all'
        ? displayedCards
        : displayedCards.filter(c => c.cat === currentFilter);

    count.textContent = `Showing ${filtered.length} card${filtered.length !== 1 ? 's' : ''}`;

    filtered.forEach((card, i) => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4';
        col.style.animationDelay = `${i * 50}ms`;
        col.innerHTML = `
            <div class="flashcard" data-cat="${card.cat}">
                <div class="flashcard-inner">
                    <div class="flashcard-front" style="background: linear-gradient(135deg, ${catColors[card.cat]} 0%, rgba(0,0,0,0.15) 100%);">
                        <div class="flashcard-category"><i class="fas ${catIcons[card.cat]}"></i> ${card.cat}</div>
                        <div class="flashcard-q">${card.q}</div>
                        <div class="flashcard-hint"><i class="fas fa-hand-pointer"></i> Tap to reveal</div>
                    </div>
                    <div class="flashcard-back">
                        <div class="flashcard-a">${card.a}</div>
                        <div class="flashcard-hint"><i class="fas fa-undo"></i> Tap to flip back</div>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(col);
    });

    // Add click handlers
    document.querySelectorAll('.flashcard').forEach(c => {
        c.addEventListener('click', () => c.classList.toggle('flipped'));
    });
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.remove('active', 'btn-primary');
            b.classList.add('btn-outline-primary');
        });
        btn.classList.add('active', 'btn-primary');
        btn.classList.remove('btn-outline-primary');
        currentFilter = btn.dataset.filter;
        renderCards();
    });
});

// Shuffle
document.getElementById('shuffleBtn').addEventListener('click', () => {
    displayedCards = [...displayedCards].sort(() => Math.random() - 0.5);
    renderCards();
});

// Initial render
renderCards();
