// Quiz Data - Comprehensive Question Database

const quizData = {
    ancient: {
        title: 'Ancient India Quiz',
        timeLimit: 900, // 15 minutes in seconds
        questions: [
            {
                id: 1,
                question: 'Which Mauryan emperor is famous for spreading Buddhism?',
                options: ['Chandragupta Maurya', 'Ashoka', 'Bindusara', 'Harsha'],
                correct: 1,
                explanation: 'Ashoka, the grandson of Chandragupta Maurya, was instrumental in spreading Buddhism throughout Asia after his conversion.'
            },
            {
                id: 2,
                question: 'What is the oldest Veda?',
                options: ['Sama Veda', 'Yajur Veda', 'Rig Veda', 'Atharva Veda'],
                correct: 2,
                explanation: 'The Rig Veda is the oldest among the four Vedas, composed during the early Vedic period (1500-1200 BCE).'
            },
            {
                id: 3,
                question: 'Which ancient Indian mathematician calculated the value of Pi?',
                options: ['Bhaskara I', 'Aryabhata', 'Varahamihira', 'Brahmagupta'],
                correct: 1,
                explanation: 'Aryabhata was a renowned mathematician and astronomer who made significant contributions to calculating Pi and understanding astronomy.'
            },
            {
                id: 4,
                question: 'What was the capital of the Mauryan Empire?',
                options: ['Pataliputra', 'Ujjain', 'Mathura', 'Varanasi'],
                correct: 0,
                explanation: 'Pataliputra (modern Patna) was the capital of the Mauryan Empire, located on the Ganges river.'
            },
            {
                id: 5,
                question: 'Who founded the Gupta Empire?',
                options: ['Samudragupta', 'Chandragupta I', 'Chandragupta II', 'Vikramaditya'],
                correct: 1,
                explanation: 'Chandragupta I (320-335 CE) founded the Gupta Empire, establishing one of India\'s greatest dynasties.'
            },
            {
                id: 6,
                question: 'The Indus Valley Civilization flourished during which period?',
                options: ['3000-1500 BCE', '2300-1750 BCE', '1500-1000 BCE', '1000-600 BCE'],
                correct: 1,
                explanation: 'The Indus Valley Civilization thrived from approximately 2300 BCE to 1750 BCE in the Indus River valley.'
            },
            {
                id: 7,
                question: 'Which famous Sanskrit drama was written by Kalidasa?',
                options: ['Mudraraksasa', 'Mricchakatika', 'Shakuntala', 'Ratnavali'],
                correct: 2,
                explanation: 'Kalidasa\'s "Shakuntala" is one of the finest examples of Sanskrit literature and remains widely performed today.'
            },
            {
                id: 8,
                question: 'What was the primary purpose of the Arthashastra?',
                options: ['Religious teachings', 'Political and economic strategy', 'Medical knowledge', 'Astronomical calculations'],
                correct: 1,
                explanation: 'The Arthashastra by Kautilya (Chanakya) was a treatise on statecraft, economics, and political strategy for rulers.'
            },
            {
                id: 9,
                question: 'Which emperor was known as the "Indian Napoleon"?',
                options: ['Ashoka', 'Samudragupta', 'Chandragupta II', 'Harsha'],
                correct: 1,
                explanation: 'Samudragupta (335-375 CE) of the Gupta Empire was compared to Napoleon due to his extensive military conquests and expansion.'
            },
            {
                id: 10,
                question: 'What is the decimal system\'s ancient Indian contribution called?',
                options: ['Binary system', 'Hexadecimal', 'Place-value notation', 'Fibonacci sequence'],
                correct: 2,
                explanation: 'Ancient Indians developed the decimal system with place-value notation and the concept of zero, revolutionizing mathematics.'
            },
            {
                id: 11,
                question: 'Which university is famous as an ancient center of learning in India?',
                options: ['Delhi University', 'Nalanda', 'Banaras Hindu University', 'Aligarh University'],
                correct: 1,
                explanation: 'Nalanda University was a renowned ancient center of learning that attracted scholars from across Asia.'
            },
            {
                id: 12,
                question: 'Who was the famous physician during the Gupta age?',
                options: ['Sushruta', 'Charaka', 'Both were famous', 'Dhanvantari'],
                correct: 2,
                explanation: 'Both Charaka and Sushruta were renowned physicians who contributed significantly to Ayurveda during different periods.'
            },
            {
                id: 13,
                question: 'The Iron Pillar of Delhi is a testament to which ancient achievement?',
                options: ['Architectural skill', 'Metallurgical knowledge', 'Military power', 'Agricultural advancement'],
                correct: 1,
                explanation: 'The Iron Pillar demonstrates advanced metallurgical techniques and rust-resistant technology of ancient India.'
            },
            {
                id: 14,
                question: 'What does "Varna" system refer to in ancient India?',
                options: ['Color of clothes', 'Social classification', 'Type of currency', 'Military units'],
                correct: 1,
                explanation: 'The Varna system was an ancient Indian social classification system that divided society into different groups based on occupation.'
            },
            {
                id: 15,
                question: 'Which philosophical concept emphasizes non-violence in ancient Indian texts?',
                options: ['Karma', 'Dharma', 'Ahimsa', 'Maya'],
                correct: 2,
                explanation: 'Ahimsa (non-violence) is a fundamental principle in Hindu, Buddhist, and Jain philosophies that gained prominence in ancient India.'
            },
            {
                id: 16,
                question: 'The Battle of Plassey was fought in which year?',
                options: ['1757', '1757', '1855', '1947'],
                correct: 0,
                explanation: 'The Battle of Plassey in 1757 marked a significant turning point in British colonial expansion in India.'
            },
            {
                id: 17,
                question: 'Who was Chanakya (Kautilya)?',
                options: ['A general', 'A political advisor', 'A merchant', 'A sculptor'],
                correct: 1,
                explanation: 'Chanakya was the brilliant political advisor and strategist of Chandragupta Maurya, author of the Arthashastra.'
            },
            {
                id: 18,
                question: 'What was the main export commodity from ancient India to Rome?',
                options: ['Gold', 'Spices', 'Iron', 'Copper'],
                correct: 1,
                explanation: 'Spices were highly valued commodities from ancient India that were exported to Rome and other parts of the world.'
            },
            {
                id: 19,
                question: 'Which Gupta ruler patronized the mathematician Aryabhata?',
                options: ['Chandragupta I', 'Samudragupta', 'Chandragupta II', 'Skandagupta'],
                correct: 2,
                explanation: 'Chandragupta II (375-415 CE) was a great patron of arts and sciences, including the mathematician Aryabhata.'
            },
            {
                id: 20,
                question: 'What was the primary script used in the Indus Valley Civilization?',
                options: ['Sanskrit', 'Prakrit', 'Indus script', 'Brahmi'],
                correct: 2,
                explanation: 'The Indus script was used by the Indus Valley Civilization, and it remains undeciphered to this day.'
            },
            {
                id: 21,
                question: 'Which technique of warfare was introduced during the Mauryan period?',
                options: ['Chariot warfare', 'Elephant warfare', 'Naval warfare', 'Guerrilla warfare'],
                correct: 1,
                explanation: 'Elephant warfare was extensively used during the Mauryan period, giving them a significant military advantage.'
            },
            {
                id: 22,
                question: 'What was the primary religion during the Vedic period?',
                options: ['Buddhism', 'Jainism', 'Hinduism (Vedic religion)', 'Islam'],
                correct: 2,
                explanation: 'The Vedic religion, which later evolved into Hinduism, was the primary belief system during the Vedic period.'
            },
            {
                id: 23,
                question: 'Who is credited with bringing Buddhism to Japan?',
                options: ['Ashoka', 'Sarva missionaries from Ashoka\'s empire', 'Xuanzang', 'None of the above'],
                correct: 1,
                explanation: 'Ashoka sent missionaries throughout Asia, including those who helped spread Buddhism to various regions.'
            },
            {
                id: 24,
                question: 'What does the term "Chakravartin" mean?',
                options: ['Wheel worker', 'Universal ruler', 'Chariot driver', 'Merchant king'],
                correct: 1,
                explanation: 'Chakravartin refers to a universal ruler whose dominion extends in all directions, a concept in ancient Indian politics.'
            },
            {
                id: 25,
                question: 'Which metal coins were primarily used during the Gupta period?',
                options: ['Gold', 'Silver', 'Both gold and silver', 'Copper'],
                correct: 2,
                explanation: 'Both gold and silver coins were used during the Gupta period, indicating a well-developed monetary system.'
            }
        ]
    },

    medieval: {
        title: 'Medieval India Quiz',
        timeLimit: 900,
        questions: [
            {
                id: 1,
                question: 'Who was the founder of the Delhi Sultanate?',
                options: ['Muhammad bin Tughlaq', 'Qutb-ud-din Aibak', 'Alauddin Khalji', 'Firoz Shah Tughlaq'],
                correct: 1,
                explanation: 'Qutb-ud-din Aibak established the Delhi Sultanate in 1206 after defeating Muhammad Ghori.'
            },
            {
                id: 2,
                question: 'In which year did Babur establish the Mughal Empire?',
                options: ['1526', '1556', '1605', '1627'],
                correct: 0,
                explanation: 'Babur defeated Ibrahim Lodi at the Battle of Panipat in 1526, establishing the Mughal Empire.'
            },
            {
                id: 3,
                question: 'Who was the builder of the Taj Mahal?',
                options: ['Babur', 'Akbar', 'Shah Jahan', 'Jahangir'],
                correct: 2,
                explanation: 'Emperor Shah Jahan built the Taj Mahal as a mausoleum for his wife Mumtaz Mahal (1632-1653).'
            },
            {
                id: 4,
                question: 'Which Delhi Sultanate dynasty lasted the longest?',
                options: ['Slave Dynasty', 'Khalji Dynasty', 'Tughlaq Dynasty', 'Lodi Dynasty'],
                correct: 2,
                explanation: 'The Tughlaq Dynasty (1320-1414) was the longest-reigning dynasty of the Delhi Sultanate.'
            },
            {
                id: 5,
                question: 'Who was the first female ruler of Delhi Sultanate?',
                options: ['Nur Jahan', 'Razia Sultana', 'Jahara', 'Gulbadan Begum'],
                correct: 1,
                explanation: 'Razia Sultana (1236-1240) was the first and only female ruler of the Delhi Sultanate during the Slave Dynasty.'
            },
            {
                id: 6,
                question: 'Which Mughal emperor is known for his religious tolerance and "Din-i-Ilahi"?',
                options: ['Babur', 'Akbar', 'Jahangir', 'Aurangzeb'],
                correct: 1,
                explanation: 'Akbar (1556-1605) was known for promoting religious tolerance and creating "Din-i-Ilahi" (Religion of God).'
            },
            {
                id: 7,
                question: 'Who compiled the Sikandar Nama?',
                options: ['Amir Khusrau', 'Mir Taqi Mir', 'Ghalib', 'Hafiz'],
                correct: 0,
                explanation: 'Amir Khusrau was a renowned poet and musician who compiled historical and literary works during the medieval period.'
            },
            {
                id: 8,
                question: 'Which Mughal administration system rewarded military and civil officials with land grants?',
                options: ['Zamindari', 'Mansabdari', 'Mukti', 'Jagirdari'],
                correct: 1,
                explanation: 'The Mansabdari system was a grading system for military and civil officials in the Mughal administration.'
            },
            {
                id: 9,
                question: 'Where is the Red Fort located?',
                options: ['Agra', 'Delhi', 'Lahore', 'Jaipur'],
                correct: 1,
                explanation: 'The Red Fort, built by Shah Jahan, is located in Delhi and is a UNESCO World Heritage Site.'
            },
            {
                id: 10,
                question: 'Who built the Qutb Minar?',
                options: ['Akbar', 'Qutb-ud-din Aibak', 'Alauddin Khalji', 'Babur'],
                correct: 1,
                explanation: 'Qutb-ud-din Aibak began the construction of the Qutb Minar in 1193, representing early Islamic architecture in India.'
            },
            {
                id: 11,
                question: 'Which Deccan Sultanate was the first to be established?',
                options: ['Adil Shahi', 'Nizam Shahi', 'Bahmani Sultanate', 'Golconda'],
                correct: 2,
                explanation: 'The Bahmani Sultanate was the first Deccan Sultanate, established in 1347 in the Deccan region.'
            },
            {
                id: 12,
                question: 'Who was the founder of the Vijayanagara Empire?',
                options: ['Krishnadevaraya', 'Harihara', 'Bukka', 'Rama Raya'],
                correct: 1,
                explanation: 'The Vijayanagara Empire was founded by Harihara and Bukka (brothers) in 1336 as a Hindu kingdom.'
            },
            {
                id: 13,
                question: 'Which language became the language of the Mughal court?',
                options: ['Sanskrit', 'Hindi', 'Persian', 'Arabic'],
                correct: 2,
                explanation: 'Persian was the language of the Mughal court and administration, giving rise to Indo-Persian culture.'
            },
            {
                id: 14,
                question: 'Who was Nur Jahan?',
                options: ['Wife of Akbar', 'Wife of Jahangir', 'Sister of Shah Jahan', 'Daughter of Aurangzeb'],
                correct: 1,
                explanation: 'Nur Jahan was the wife of Emperor Jahangir and wielded considerable political influence during his reign.'
            },
            {
                id: 15,
                question: 'Which architectural style represents the synthesis of Hindu and Islamic traditions?',
                options: ['Dravidian', 'Indo-Islamic', 'Gothic', 'Byzantine'],
                correct: 1,
                explanation: 'Indo-Islamic architecture represents a blend of Islamic architectural principles with Indian design elements.'
            },
            {
                id: 16,
                question: 'Who was the court musician of Akbar?',
                options: ['Tansen', 'Fayyazi', 'Jahangir', 'Mullah Do Piaza'],
                correct: 0,
                explanation: 'Tansen was a renowned musician and composer at Akbar\'s court, known for his contribution to Hindustani music.'
            },
            {
                id: 17,
                question: 'Which ruler is known as "The Conqueror of Calicut"?',
                options: ['Alauddin Khalji', 'Muhammad bin Tughlaq', 'Firoz Shah', 'Malik Kafur'],
                correct: 3,
                explanation: 'Malik Kafur, a general under Alauddin Khalji, conquered Calicut and brought wealth to the sultanate.'
            },
            {
                id: 18,
                question: 'What was the primary script used in Mughal administration?',
                options: ['Devanagari', 'Persian', 'Arabic', 'Brahmi'],
                correct: 1,
                explanation: 'Persian was the official script used in Mughal administrative documents and court records.'
            },
            {
                id: 19,
                question: 'Who wrote the "Ain-i-Akbari"?',
                options: ['Mir Taqi Mir', 'Abul Fazl', 'Amir Khusrau', 'Faizi'],
                correct: 1,
                explanation: '"Ain-i-Akbari" is an administrative encyclopedia written by Abul Fazl describing Akbar\'s reign and administration.'
            },
            {
                id: 20,
                question: 'Which monument represents the pinnacle of Mughal architecture?',
                options: ['Red Fort', 'Taj Mahal', 'Fatehpur Sikri', 'Jama Masjid'],
                correct: 1,
                explanation: 'The Taj Mahal is widely considered the finest example of Mughal architectural achievement.'
            },
            {
                id: 21,
                question: 'Who founded Fatehpur Sikri?',
                options: ['Babur', 'Akbar', 'Jahangir', 'Shah Jahan'],
                correct: 1,
                explanation: 'Akbar established Fatehpur Sikri as his capital, known for its architectural beauty and urban planning.'
            },
            {
                id: 22,
                question: 'Which Mughal emperor expanded the empire to its greatest extent?',
                options: ['Akbar', 'Jahangir', 'Shah Jahan', 'Aurangzeb'],
                correct: 3,
                explanation: 'Aurangzeb (1658-1707) expanded the Mughal Empire to its maximum territorial extent through military campaigns.'
            },
            {
                id: 23,
                question: 'What was the Jizya tax?',
                options: ['Military tax', 'Agricultural tax', 'Tax on non-Muslims', 'Trade tax'],
                correct: 2,
                explanation: 'Jizya was a tax levied on non-Muslim subjects in Islamic states as part of the taxation system.'
            },
            {
                id: 24,
                question: 'Who was Shivaji?',
                options: ['Mughal general', 'Maratha warrior-king', 'Delhi Sultan', 'Sikh leader'],
                correct: 1,
                explanation: 'Shivaji was a legendary Maratha warrior-king who resisted Mughal expansion and established a strong kingdom.'
            },
            {
                id: 25,
                question: 'Which sultanate was known for its naval power and trade?',
                options: ['Delhi Sultanate', 'Bengal Sultanate', 'Gujarat Sultanate', 'Bahmani Sultanate'],
                correct: 2,
                explanation: 'The Gujarat Sultanate was known for its maritime trade networks and naval capabilities in the Arabian Sea.'
            }
        ]
    },

    modern: {
        title: 'Modern India Quiz',
        timeLimit: 900,
        questions: [
            {
                id: 1,
                question: 'Who is known as the "Father of the Nation"?',
                options: ['Jawaharlal Nehru', 'Sardar Patel', 'Mahatma Gandhi', 'Subhas Chandra Bose'],
                correct: 2,
                explanation: 'Mahatma Gandhi is revered as the "Father of the Nation" for his leadership in India\'s independence movement.'
            },
            {
                id: 2,
                question: 'In which year did India gain independence?',
                options: ['1947', '1950', '1946', '1945'],
                correct: 0,
                explanation: 'India gained independence on August 15, 1947, ending British colonial rule.'
            },
            {
                id: 3,
                question: 'When did India adopt its Constitution?',
                options: ['August 15, 1947', 'January 26, 1950', 'November 26, 1949', 'December 25, 1950'],
                correct: 1,
                explanation: 'India adopted its Constitution on January 26, 1950, becoming a sovereign democratic republic.'
            },
            {
                id: 4,
                question: 'Who was the first Prime Minister of independent India?',
                options: ['Sardar Patel', 'Jawaharlal Nehru', 'Mahatma Gandhi', 'Dr. Ambedkar'],
                correct: 1,
                explanation: 'Jawaharlal Nehru served as the first Prime Minister of independent India from 1947 to 1964.'
            },
            {
                id: 5,
                question: 'Who was the architect of the Indian Constitution?',
                options: ['Jawaharlal Nehru', 'Dr. Ambedkar', 'Sardar Patel', 'Rajendra Prasad'],
                correct: 1,
                explanation: 'Dr. B.R. Ambedkar was the Chairman of the Drafting Committee and architect of the Indian Constitution.'
            },
            {
                id: 6,
                question: 'What is the Salt March famously associated with?',
                options: ['Nehru\'s march', 'Patel\'s march', 'Gandhi\'s civil disobedience', 'Bose\'s military campaign'],
                correct: 2,
                explanation: 'The Salt March (1930) led by Gandhi was a major act of civil disobedience against British salt monopoly.'
            },
            {
                id: 7,
                question: 'Which freedom fighter is known as "Netaji"?',
                options: ['Bhagat Singh', 'Subhas Chandra Bose', 'Lala Lajpat Rai', 'Rajendra Prasad'],
                correct: 1,
                explanation: '"Netaji" (meaning leader) was the title given to Subhas Chandra Bose for his revolutionary activities.'
            },
            {
                id: 8,
                question: 'Who unified the princely states into the Indian Union?',
                options: ['Jawaharlal Nehru', 'Sardar Vallabhbhai Patel', 'Dr. Ambedkar', 'Rajendra Prasad'],
                correct: 1,
                explanation: 'Sardar Patel, known as the "Iron Man of India," unified over 500 princely states into the Indian Union.'
            },
            {
                id: 9,
                question: 'What was the Non-Cooperation Movement launched against?',
                options: ['French rule', 'British rule', 'Portuguese rule', 'Dutch rule'],
                correct: 1,
                explanation: 'The Non-Cooperation Movement (1920-1922) led by Gandhi sought to boycott British institutions and goods.'
            },
            {
                id: 10,
                question: 'Who was the first President of independent India?',
                options: ['Jawaharlal Nehru', 'Rajendra Prasad', 'S. Radhakrishnan', 'Zakir Hussain'],
                correct: 1,
                explanation: 'Dr. Rajendra Prasad served as the first President of independent India (1950-1962).'
            },
            {
                id: 11,
                question: 'Which famous court case challenged British authority in India?',
                options: ['Chauri Chaura trial', 'Sedition case against Gandhi', 'Kanpur Conspiracy case', 'Alipore Bomb case'],
                correct: 1,
                explanation: 'Gandhi was tried and imprisoned for sedition charges, which became a symbolic moment in the independence movement.'
            },
            {
                id: 12,
                question: 'What does Satyagraha mean?',
                options: ['Truth force', 'Non-violence', 'Civil disobedience', 'All of the above'],
                correct: 3,
                explanation: 'Satyagraha (truth force) was Gandhi\'s philosophy combining truth-telling, non-violence, and civil disobedience.'
            },
            {
                id: 13,
                question: 'Which movement is known as "Quit India"?',
                options: ['1920', '1930', '1942', '1946'],
                correct: 2,
                explanation: 'The Quit India Movement (1942) demanded immediate British withdrawal from India.'
            },
            {
                id: 14,
                question: 'Who was the famous revolutionary executed for his role in independence struggle?',
                options: ['Subhas Chandra Bose', 'Bhagat Singh', 'Lala Lajpat Rai', 'Khudiram Bose'],
                correct: 1,
                explanation: 'Bhagat Singh was executed in 1931 for his revolutionary activities, becoming a martyr of the independence movement.'
            },
            {
                id: 15,
                question: 'In which year did the Indian National Congress form?',
                options: ['1855', '1885', '1905', '1915'],
                correct: 1,
                explanation: 'The Indian National Congress was founded in 1885, becoming the primary organization of the independence movement.'
            },
            {
                id: 16,
                question: 'What triggered the 1857 Rebellion?',
                options: ['Excessive taxation', 'Greased cartridges', 'Religious persecution', 'Trade exploitation'],
                correct: 1,
                explanation: 'The use of greased cartridges (suspected to contain cow and pig fat) triggered the 1857 Rebellion among Indian soldiers.'
            },
            {
                id: 17,
                question: 'Who was the first woman to be elected Prime Minister in India?',
                options: ['Indira Gandhi', 'Pratibha Patil', 'Sarojini Naidu', 'Rajkumari Amrit Kaur'],
                correct: 0,
                explanation: 'Indira Gandhi was the first woman Prime Minister of India, serving from 1966-1977 and 1980-1984.'
            },
            {
                id: 18,
                question: 'What was the primary goal of the Swadeshi Movement?',
                options: ['Political independence', 'Economic independence through local products', 'Religious reform', 'Social equality'],
                correct: 1,
                explanation: 'The Swadeshi Movement promoted the use of Indian-made goods and boycott of British products for economic independence.'
            },
            {
                id: 19,
                question: 'Which freedom fighter is known for the slogan "Jai Hind"?',
                options: ['Gandhi', 'Nehru', 'Subhas Chandra Bose', 'Patel'],
                correct: 2,
                explanation: 'Subhas Chandra Bose popularized the slogan "Jai Hind" (Victory to India) during the independence struggle.'
            },
            {
                id: 20,
                question: 'What is the Green Revolution associated with?',
                options: ['Environmental protection', 'Agricultural development', 'Industrial growth', 'Technological advancement'],
                correct: 1,
                explanation: 'The Green Revolution (1960s onwards) aimed at increasing agricultural productivity and achieving food self-sufficiency.'
            },
            {
                id: 21,
                question: 'Who was India\'s first Chief Justice?',
                options: ['H.J. Kania', 'M. Patanjali Sastri', 'B.K. Mukherjea', 'S.R. Das'],
                correct: 0,
                explanation: 'H.J. Kania served as the first Chief Justice of India from 1950 to 1951.'
            },
            {
                id: 22,
                question: 'What year did India become a nuclear power?',
                options: ['1974', '1998', '1995', '1990'],
                correct: 0,
                explanation: 'India conducted its first nuclear test in 1974, establishing itself as a nuclear power.'
            },
            {
                id: 23,
                question: 'Which economic policy was introduced in 1991?',
                options: ['Planned economy', 'Economic liberalization', 'Socialist economy', 'Mixed economy'],
                correct: 1,
                explanation: 'Economic liberalization was introduced in 1991, opening up India\'s economy to foreign investment and trade.'
            },
            {
                id: 24,
                question: 'Who is known as the "Iron Man of India"?',
                options: ['Gandhi', 'Nehru', 'Sardar Patel', 'Ambedkar'],
                correct: 2,
                explanation: 'Sardar Vallabhbhai Patel is known as the "Iron Man of India" for his role in unifying princely states.'
            },
            {
                id: 25,
                question: 'What was Partition primarily about?',
                options: ['Division of provinces', 'Division of British India into India and Pakistan', 'Division of political power', 'Division of resources'],
                correct: 1,
                explanation: 'Partition (1947) resulted in the division of British India into two independent nations: India and Pakistan.'
            }
        ]
    },

    monuments: {
        title: 'Monuments & Heritage Quiz',
        timeLimit: 720,
        questions: [
            { id: 1, question: 'In which state is the Taj Mahal located?', options: ['Delhi', 'Uttar Pradesh', 'Rajasthan', 'Karnataka'], correct: 1, explanation: 'The Taj Mahal is located in Agra, Uttar Pradesh.' },
            { id: 2, question: 'When was the Taj Mahal built?', options: ['1526-1540', '1600-1620', '1632-1653', '1700-1730'], correct: 2, explanation: 'The Taj Mahal was built by Shah Jahan from 1632 to 1653.' },
            { id: 3, question: 'How tall is the Qutb Minar?', options: ['50 meters', '65 meters', '73 meters', '80 meters'], correct: 2, explanation: 'The Qutb Minar is approximately 73 meters tall, making it the tallest brick minaret in the world.' },
            { id: 4, question: 'Which monument is known as the "Palace of Winds"?', options: ['Red Fort', 'Hawa Mahal', 'City Palace', 'Mehrangarh Fort'], correct: 1, explanation: 'Hawa Mahal in Jaipur is known as the "Palace of Winds" due to its design with 953 small windows.' },
            { id: 5, question: 'In which city is the Red Fort located?', options: ['Agra', 'Jaipur', 'Delhi', 'Lucknow'], correct: 2, explanation: 'The Red Fort is located in Delhi and is a UNESCO World Heritage Site.' },
            { id: 6, question: 'Which cave complex is known for its Buddhist murals?', options: ['Ajanta', 'Ellora', 'Barabar', 'Udayagiri'], correct: 0, explanation: 'Ajanta Caves are renowned for their beautiful Buddhist murals and sculptures.' },
            { id: 7, question: 'How many caves are there in Ellora?', options: ['20', '30', '34', '40'], correct: 2, explanation: 'Ellora has 34 rock-cut caves representing Buddhist, Hindu, and Jain traditions.' },
            { id: 8, question: 'What is Khajuraho famous for?', options: ['Temples with intricate carvings', 'Palaces', 'Fortifications', 'Sculptures'], correct: 0, explanation: 'Khajuraho temples are famous for their intricate stone carvings and architectural beauty.' },
            { id: 9, question: 'When was Fatehpur Sikri abandoned?', options: ['1590', '1605', '1623', '1707'], correct: 0, explanation: 'Fatehpur Sikri was abandoned around 1590, though the exact reasons remain debated by historians.' },
            { id: 10, question: 'Which city is home to the Jama Masjid?', options: ['Agra', 'Delhi', 'Lucknow', 'Hyderabad'], correct: 1, explanation: 'The Jama Masjid in Delhi is one of the largest mosques in India.' },
            { id: 11, question: 'What is special about the Iron Pillar of Delhi?', options: ['Height', 'Weight', 'Rust resistance', 'Age'], correct: 2, explanation: 'The Iron Pillar is remarkable for its rust-resistant properties, demonstrating advanced metallurgical knowledge.' },
            { id: 12, question: 'Which monument has a famous echo?', options: ['Taj Mahal', 'Red Fort', 'Jama Masjid', 'Qutb Minar'], correct: 2, explanation: 'The Jama Masjid has unique acoustic properties that create an interesting echo effect.' },
            { id: 13, question: 'In which UNESCO World Heritage Site would you find the Virupaksha Temple?', options: ['Hampi', 'Khajuraho', 'Ellora', 'Ajanta'], correct: 0, explanation: 'The Virupaksha Temple is located in Hampi, a UNESCO World Heritage Site.' },
            { id: 14, question: 'Which monument is known as "Agra Fort"?', options: ['Red Fort', 'Fort Agra', 'Agra Castle', 'Shah Jahan\'s Fort'], correct: 0, explanation: 'The Red Fort in Agra, also called Agra Fort, is an important Mughal structure.' },
            { id: 15, question: 'How many pillars support the Taj Mahal?', options: ['4', '8', 'Multiple', 'Platform-based'], correct: 2, explanation: 'The Taj Mahal is built on a platform with elaborate foundations rather than traditional pillars.' },
            { id: 16, question: 'Which Indian monument is known for its Shalimar Gardens?', options: ['Taj Mahal', 'Red Fort', 'Fatehpur Sikri', 'Jama Masjid'], correct: 0, explanation: 'While not directly part of the Taj Mahal, similar gardens exemplify Mughal garden architecture.' },
            { id: 17, question: 'What is the primary material used in the Taj Mahal?', options: ['Red sandstone', 'Marble', 'Granite', 'Limestone'], correct: 1, explanation: 'The Taj Mahal is primarily built of white and semi-transparent marble from Rajasthan.' },
            { id: 18, question: 'In which year was the Taj Mahal declared a UNESCO World Heritage Site?', options: ['1972', '1983', '1995', '2001'], correct: 1, explanation: 'The Taj Mahal was inscribed as a UNESCO World Heritage Site in 1983.' },
            { id: 19, question: 'Which temple is dedicated to Lord Venkateswara?', options: ['Meenakshi', 'Tirupati', 'Varanasi', 'Somnath'], correct: 1, explanation: 'The Tirupati Temple is dedicated to Lord Venkateswara and is one of the richest temples in India.' },
            { id: 20, question: 'What is Mehrangarh Fort famous for?', options: ['Red sandstone construction', 'Location in desert', 'Royal palace', 'All of the above'], correct: 3, explanation: 'Mehrangarh Fort in Jodhpur is famous for its impressive red sandstone construction and royal heritage.' }
        ]
    },

    culture: {
        title: 'Culture & Arts Quiz',
        timeLimit: 720,
        questions: [
            { id: 1, question: 'Which classical Indian dance originated in Tamil Nadu?', options: ['Bharatanatyam', 'Kathak', 'Odissi', 'Kuchipu'], correct: 0, explanation: 'Bharatanatyam is a classical dance form from Tamil Nadu with ancient roots in temple rituals.' },
            { id: 2, question: 'What does Natyashastra primarily deal with?', options: ['Dance theory', 'Music theory', 'Theater arts', 'All of the above'], correct: 3, explanation: 'Natyashastra is an ancient Indian treatise covering all aspects of performing arts including dance, music, and theater.' },
            { id: 3, question: 'Which stringed instrument is primarily used in Hindustani classical music?', options: ['Sitar', 'Veena', 'Mridangam', 'Bansuri'], correct: 0, explanation: 'The Sitar is a primary stringed instrument in Hindustani classical music, popularized by musicians like Ravi Shankar.' },
            { id: 4, question: 'What is the oldest classical music system in India?', options: ['Hindustani', 'Carnatic', 'Both are equally old', 'Bhajans'], correct: 2, explanation: 'Both Hindustani and Carnatic music systems have ancient origins and have developed over centuries.' },
            { id: 5, question: 'Which Indian festival is associated with lights and colors?', options: ['Holi', 'Diwali', 'Both', 'Neither'], correct: 2, explanation: 'Both Holi (festival of colors) and Diwali (festival of lights) are major Indian festivals with cultural significance.' },
            { id: 6, question: 'What is the traditional Indian art of painting on cloth?', options: ['Warli', 'Madhubani', 'Batik', 'Thangka'], correct: 2, explanation: 'Batik is an ancient technique of wax-resist dying used to create beautiful patterns on cloth.' },
            { id: 7, question: 'Which Indian literary form uses 64 art forms as its basis?', options: ['Vedas', 'Puranas', 'Kamasutra', 'Arthashastra'], correct: 2, explanation: 'The Kamasutra mentions 64 art forms encompassing music, dance, painting, and other cultural practices.' },
            { id: 8, question: 'What is Kathak primarily known for?', options: ['Temple dance', 'Folk dance', 'Court entertainment', 'Wrestling'], correct: 2, explanation: 'Kathak is a classical dance form that developed in the courts of North India and emphasizes storytelling through dance.' },
            { id: 9, question: 'Which Indian textile is known for its elaborate embroidery?', options: ['Chanderi', 'Bandhani', 'Zari', 'Phulkari'], correct: 3, explanation: 'Phulkari from Punjab is famous for its elaborate embroidery with floral patterns.' },
            { id: 10, question: 'What is the main subject of Indian miniature paintings?', options: ['Religious themes', 'Court scenes', 'Nature', 'All of the above'], correct: 3, explanation: 'Indian miniature paintings covered diverse subjects including religious themes, court life, and nature.' },
            { id: 11, question: 'Which percussion instrument is primarily used in Carnatic music?', options: ['Tabla', 'Mridangam', 'Dhol', 'Dholak'], correct: 1, explanation: 'The Mridangam is a barrel-shaped drum and the primary percussion instrument in Carnatic classical music.' },
            { id: 12, question: 'What does "Rasa" refer to in Indian arts?', options: ['Color', 'Emotional essence', 'Rhythm', 'Melody'], correct: 1, explanation: '"Rasa" refers to the emotional essence or flavor in performing arts, a fundamental concept in Indian aesthetics.' },
            { id: 13, question: 'Which Indian art form uses shadows for storytelling?', options: ['Kathakali', 'Shadow puppetry', 'Kathak', 'Bharatanatyam'], correct: 1, explanation: 'Shadow puppetry (Wayang Kulit style) uses silhouettes to tell stories, particularly popular in South India.' },
            { id: 14, question: 'What is the traditional cloth-printing method called "Bandhani"?', options: ['Tie and dye', 'Block printing', 'Batik', 'Stencil printing'], correct: 0, explanation: 'Bandhani is an ancient tie-and-dye technique producing intricate patterns, popular in Rajasthan and Gujarat.' },
            { id: 15, question: 'Which form of Indian cooking is listed as UNESCO Intangible Cultural Heritage?', options: ['Tandoori cooking', 'Traditional Ayurvedic cooking', 'All traditional cooking', 'South Indian cuisine'], correct: 2, explanation: 'Various forms of Indian traditional cooking have been recognized for their cultural significance and heritage value.' },
            { id: 16, question: 'What is Madhubani painting traditionally used for?', options: ['Wall decoration', 'Religious rituals', 'Canvas art', 'Court display'], correct: 1, explanation: 'Madhubani paintings from Bihar have traditionally been created for religious purposes and home decoration.' },
            { id: 17, question: 'Which Indian musical form is based on devotional themes?', options: ['Raag', 'Bhajan', 'Taal', 'Rasa'], correct: 1, explanation: 'Bhajans are devotional songs that are central to Indian religious and cultural traditions.' },
            { id: 18, question: 'What is Warli art known for?', options: ['Geometric patterns', 'Realism', 'Abstract forms', 'Miniature work'], correct: 0, explanation: 'Warli art uses simple geometric patterns and is created by the tribal Warli people of Maharashtra.' },
            { id: 19, question: 'Which classical dance form emphasizes facial expressions and mudras?', options: ['Kathak', 'Kathakali', 'Odissi', 'Manipuri'], correct: 1, explanation: 'Kathakali from Kerala is renowned for its elaborate facial makeup and hand gestures (mudras).' },
            { id: 20, question: 'What does "Taal" refer to in Indian classical music?', options: ['Melody', 'Rhythm and time cycle', 'Mood', 'Instrument'], correct: 1, explanation: '"Taal" is the rhythmic cycle or time measure in Indian classical music that accompanies the melody (Raag).' }
        ]
    },

    philosophy: {
        title: 'Philosophy & Religion Quiz',
        timeLimit: 720,
        questions: [
            { id: 1, question: 'How many schools of Hindu philosophy (Darshanas) are there?', options: ['Four', 'Six', 'Eight', 'Ten'], correct: 1, explanation: 'There are six orthodox schools (Astika): Nyaya, Vaisheshika, Samkhya, Yoga, Mimamsa, and Vedanta.' },
            { id: 2, question: 'Who founded Advaita Vedanta philosophy?', options: ['Ramanuja', 'Madhva', 'Adi Shankaracharya', 'Vallabha'], correct: 2, explanation: 'Adi Shankaracharya (788-820 CE) consolidated and propagated the Advaita (non-dual) Vedanta philosophy.' },
            { id: 3, question: 'What does "Ahimsa" mean?', options: ['Truth', 'Non-violence', 'Compassion', 'Purity'], correct: 1, explanation: 'Ahimsa means non-violence — a core principle of Jainism, Buddhism, and Hinduism.' },
            { id: 4, question: 'How many Four Noble Truths are there in Buddhism?', options: ['3', '4', '8', '12'], correct: 1, explanation: 'The Four Noble Truths are the core of Buddhist teaching: suffering, its cause, its end, and the path.' },
            { id: 5, question: 'Who is considered the founder of Jainism\'s current era?', options: ['Parshvanatha', 'Mahavira', 'Rishabhanatha', 'Neminatha'], correct: 1, explanation: 'Mahavira was the 24th and last Tirthankara, considered the founder of Jainism as practiced today.' },
            { id: 6, question: 'What is the Bhagavad Gita part of?', options: ['Ramayana', 'Mahabharata', 'Upanishads', 'Puranas'], correct: 1, explanation: 'The Bhagavad Gita is 700 verses from the Bhishma Parva of the Mahabharata.' },
            { id: 7, question: 'What does "Moksha" mean?', options: ['Wealth', 'Desire', 'Liberation', 'Duty'], correct: 2, explanation: 'Moksha is liberation from the cycle of birth and death (samsara) — the ultimate spiritual goal.' },
            { id: 8, question: 'Who is the central figure in the Bhagavad Gita\'s discourse?', options: ['Arjuna', 'Krishna', 'Vyasa', 'Bhishma'], correct: 1, explanation: 'Lord Krishna delivers the spiritual discourse to Arjuna on the battlefield of Kurukshetra.' },
            { id: 9, question: 'Which philosopher taught Vishishtadvaita (qualified non-dualism)?', options: ['Shankaracharya', 'Ramanuja', 'Madhvacharya', 'Nimbarka'], correct: 1, explanation: 'Ramanuja (11th century) propagated Vishishtadvaita, emphasizing devotion and a qualified non-dualism.' },
            { id: 10, question: 'What is the Eightfold Path associated with?', options: ['Jainism', 'Buddhism', 'Hinduism', 'Sikhism'], correct: 1, explanation: 'The Noble Eightfold Path is the Buddhist path to end suffering: right view, intention, speech, action, livelihood, effort, mindfulness, concentration.' },
            { id: 11, question: 'Who composed the Yoga Sutras?', options: ['Vyasa', 'Patanjali', 'Kapila', 'Gautama'], correct: 1, explanation: 'Patanjali compiled the Yoga Sutras (circa 400 CE), systematizing classical yoga into 196 aphorisms.' },
            { id: 12, question: 'What is "Nirvana" in Buddhism?', options: ['Heaven', 'Extinction of desire', 'Rebirth', 'Karma'], correct: 1, explanation: 'Nirvana is the extinction of desire, aversion, and ignorance — liberation from the cycle of rebirth.' },
            { id: 13, question: 'Which Upanishad contains the story of Nachiketa?', options: ['Isha', 'Katha', 'Mundaka', 'Kena'], correct: 1, explanation: 'The Katha Upanishad tells the story of Nachiketa and Yama (god of death) discussing the nature of the self.' },
            { id: 14, question: 'What are the three gunas in Samkhya philosophy?', options: ['Past-Present-Future', 'Sattva-Rajas-Tamas', 'Dharma-Artha-Kama', 'Brahma-Vishnu-Shiva'], correct: 1, explanation: 'The three gunas are Sattva (purity), Rajas (activity), and Tamas (inertia) — qualities of all phenomena.' },
            { id: 15, question: 'Who founded Sikhism?', options: ['Guru Nanak', 'Guru Gobind Singh', 'Guru Arjan', 'Guru Tegh Bahadur'], correct: 0, explanation: 'Guru Nanak Dev (1469-1539) founded Sikhism, emphasizing one God and the equality of all humans.' }
        ]
    },

    science: {
        title: 'Science & Mathematics Quiz',
        timeLimit: 720,
        questions: [
            { id: 1, question: 'Who is credited with formalizing zero as a number?', options: ['Aryabhata', 'Brahmagupta', 'Bhaskara', 'Varahamihira'], correct: 1, explanation: 'Brahmagupta (628 CE) was the first to treat zero as a number with defined rules of arithmetic.' },
            { id: 2, question: 'Who calculated the circumference of Earth in ancient India?', options: ['Sushruta', 'Aryabhata', 'Charaka', 'Panini'], correct: 1, explanation: 'Aryabhata (499 CE) calculated Earth\'s circumference with remarkable accuracy and stated it rotates on its axis.' },
            { id: 3, question: 'Who is known as the "Father of Surgery"?', options: ['Charaka', 'Sushruta', 'Dhanvantari', 'Patanjali'], correct: 1, explanation: 'Sushruta (600 BCE) is called the father of surgery, documenting 300+ procedures in the Sushruta Samhita.' },
            { id: 4, question: 'What is Ayurveda?', options: ['A language', 'A martial art', 'A system of medicine', 'A musical form'], correct: 2, explanation: 'Ayurveda is a 3,000+ year old holistic system of medicine based on balancing body, mind, and spirit.' },
            { id: 5, question: 'Who wrote the Charaka Samhita?', options: ['Charaka', 'Sushruta', 'Patanjali', 'Vagbhata'], correct: 0, explanation: 'Charaka authored the Charaka Samhita, the foundational text of internal medicine in Ayurveda.' },
            { id: 6, question: 'What is remarkable about the Iron Pillar of Delhi?', options: ['It is 100m tall', 'It has not rusted in 1600+ years', 'It is solid gold', 'It is the oldest building'], correct: 1, explanation: 'Built circa 402 CE, the Iron Pillar has resisted corrosion for over 1,600 years — a metallurgical marvel.' },
            { id: 7, question: 'Which ancient Indian text is the earliest on linguistics?', options: ['Ashtadhyayi by Panini', 'Rigveda', 'Arthashastra', 'Manusmriti'], correct: 0, explanation: 'Panini\'s Ashtadhyayi (circa 500 BCE) is the world\'s oldest known grammar treatise, with 3,959 rules.' },
            { id: 8, question: 'Who was Bhaskara II famous for?', options: ['Poetry', 'Mathematics and astronomy', 'Medicine', 'Architecture'], correct: 1, explanation: 'Bhaskara II (12th century) made major advances in mathematics including early calculus concepts.' },
            { id: 9, question: 'What game is believed to have originated in India?', options: ['Chess', 'Polo', 'Backgammon', 'Go'], correct: 0, explanation: 'Chess originated in India as Chaturanga around the 6th century CE.' },
            { id: 10, question: 'Approximately what value did Aryabhata give for Pi?', options: ['3.0', '3.14', '3.1416', '3.141'], correct: 2, explanation: 'Aryabhata approximated Pi to 3.1416, remarkably close to the modern value.' },
            { id: 11, question: 'The Kerala School of Mathematics is known for?', options: ['Algebra', 'Calculus concepts before Europe', 'Geometry', 'Statistics'], correct: 1, explanation: 'The Kerala School (14th-16th century) developed infinite series and early calculus — predating Newton.' },
            { id: 12, question: 'Which ancient Indian university attracted scholars from Asia?', options: ['Oxford', 'Nalanda', 'Cambridge', 'Alexandria'], correct: 1, explanation: 'Nalanda University (5th-12th century) in Bihar attracted thousands of students from across Asia.' },
            { id: 13, question: 'What is "Sulba Sutras" about?', options: ['Music', 'Geometry for altar construction', 'Cooking', 'Astronomy'], correct: 1, explanation: 'The Sulba Sutras (800-200 BCE) contain some of the earliest written records of Indian mathematics, including the Pythagorean theorem.' },
            { id: 14, question: 'Who wrote the Aryabhatiya?', options: ['Aryabhata', 'Brahmagupta', 'Bhaskara', 'Mahavira'], correct: 0, explanation: 'Aryabhata wrote the Aryabhatiya at age 23 in 499 CE — a foundational text of Indian mathematics and astronomy.' },
            { id: 15, question: 'What is "Rasa Shastra"?', options: ['Cooking science', 'Ancient Indian alchemy', 'Music theory', 'Dance theory'], correct: 1, explanation: 'Rasa Shastra is the ancient Indian discipline of alchemy and metallurgy, part of the Ayurvedic tradition.' }
        ]
    },

    mixed: {
        title: 'Ultimate Challenge - Mixed Topics',
        timeLimit: 1800, // 30 minutes
        questions: [
            { id: 1, question: 'Who was the founder of the Mauryan Empire?', options: ['Ashoka', 'Chandragupta Maurya', 'Bindusara', 'Harsha'], correct: 1, explanation: 'Chandragupta Maurya established the Mauryan Empire around 322 BCE.' },
            { id: 2, question: 'Which Mughal emperor built the Taj Mahal?', options: ['Babur', 'Akbar', 'Shah Jahan', 'Jahangir'], correct: 2, explanation: 'Emperor Shah Jahan built the Taj Mahal (1632-1653) as a mausoleum for his wife.' },
            { id: 3, question: 'When did India become independent?', options: ['1947', '1950', '1946', '1945'], correct: 0, explanation: 'India gained independence on August 15, 1947.' },
            { id: 4, question: 'Who is known as the "Father of the Nation"?', options: ['Nehru', 'Gandhi', 'Patel', 'Ambedkar'], correct: 1, explanation: 'Mahatma Gandhi is revered as the "Father of the Nation" for leading India\'s independence struggle.' },
            { id: 5, question: 'Which ancient Indian system contributed the concept of zero?', options: ['Vedic system', 'Decimal system', 'Binary system', 'None'], correct: 1, explanation: 'Ancient Indian mathematicians developed the decimal system with the concept of zero.' },
            { id: 6, question: 'Who founded the Delhi Sultanate?', options: ['Muhammad bin Qasim', 'Qutb-ud-din Aibak', 'Alauddin Khalji', 'Muhammad bin Tughlaq'], correct: 1, explanation: 'Qutb-ud-din Aibak established the Delhi Sultanate in 1206.' },
            { id: 7, question: 'Which dance form originated in Tamil Nadu?', options: ['Kathak', 'Bharatanatyam', 'Odissi', 'Kathakali'], correct: 1, explanation: 'Bharatanatyam is a classical dance form from Tamil Nadu with ancient temple roots.' },
            { id: 8, question: 'What is the Arthashastra primarily about?', options: ['Poetry', 'Medical science', 'Political and economic strategy', 'Mathematics'], correct: 2, explanation: 'The Arthashastra by Kautilya is a treatise on statecraft and political economy.' },
            { id: 9, question: 'Who was the architect of the Indian Constitution?', options: ['Nehru', 'Patel', 'Dr. Ambedkar', 'Gandhi'], correct: 2, explanation: 'Dr. B.R. Ambedkar was the Chairman of the Drafting Committee of the Indian Constitution.' },
            { id: 10, question: 'Which monument is known as "Palace of Winds"?', options: ['Red Fort', 'Hawa Mahal', 'Fatehpur Sikri', 'Jama Masjid'], correct: 1, explanation: 'Hawa Mahal in Jaipur, with its 953 small windows, is known as the "Palace of Winds".' },
            { id: 11, question: 'Who was Ashoka?', options: ['A general', 'A Buddhist emperor', 'A merchant', 'A scientist'], correct: 1, explanation: 'Ashoka was a Mauryan emperor who converted to Buddhism and spread it throughout Asia.' },
            { id: 12, question: 'What was the Green Revolution about?', options: ['Environmental protection', 'Agricultural development', 'Industrial growth', 'Technological advancement'], correct: 1, explanation: 'The Green Revolution focused on increasing agricultural productivity in India.' },
            { id: 13, question: 'Which stringed instrument is used in Hindustani music?', options: ['Veena', 'Sitar', 'Mridangam', 'Tabla'], correct: 1, explanation: 'The Sitar is a primary stringed instrument in Hindustani classical music.' },
            { id: 14, question: 'Who wrote the "Ain-i-Akbari"?', options: ['Amir Khusrau', 'Abul Fazl', 'Faizi', 'Birbal'], correct: 1, explanation: '"Ain-i-Akbari" was written by Abul Fazl, describing Akbar\'s reign and administration.' },
            { id: 15, question: 'What is Natyashastra?', options: ['Dance form', 'Music instrument', 'Ancient treatise on performing arts', 'Painting technique'], correct: 2, explanation: 'Natyashastra is an ancient Indian treatise covering dance, music, drama, and theater.' },
            { id: 16, question: 'Who was the first Prime Minister of independent India?', options: ['Patel', 'Gandhi', 'Nehru', 'Rajendra Prasad'], correct: 2, explanation: 'Jawaharlal Nehru served as the first Prime Minister of independent India (1947-1964).' },
            { id: 17, question: 'Which Gupta ruler was known as "Vikramaditya"?', options: ['Chandragupta I', 'Samudragupta', 'Chandragupta II', 'Skandagupta'], correct: 2, explanation: 'Chandragupta II (375-415 CE) was known as Vikramaditya, meaning "Sun of Strength".' },
            { id: 18, question: 'What triggered the Salt March?', options: ['Taxation issue', 'British salt monopoly', 'Trade restrictions', 'Agricultural crisis'], correct: 1, explanation: 'The Salt March (1930) was a protest against the British monopoly on salt production.' },
            { id: 19, question: 'Which Deccan Sultanate was the first?', options: ['Adil Shahi', 'Nizam Shahi', 'Bahmani', 'Golconda'], correct: 2, explanation: 'The Bahmani Sultanate (1347-1527) was the first Deccan Sultanate.' },
            { id: 20, question: 'What is "Rasa" in Indian aesthetics?', options: ['Color', 'Rhythm', 'Emotional essence', 'Movement'], correct: 2, explanation: '"Rasa" refers to the emotional essence or flavor in Indian performing arts.' },
            { id: 21, question: 'Who was Razia Sultana?', options: ['Mughal queen', 'First female Delhi Sultan', 'Poet', 'Musician'], correct: 1, explanation: 'Razia Sultana (1236-1240) was the first and only female ruler of the Delhi Sultanate.' },
            { id: 22, question: 'What is Bandhani?', options: ['Dance form', 'Tie-and-dye textile technique', 'Musical instrument', 'Painting style'], correct: 1, explanation: 'Bandhani is an ancient tie-and-dye technique for creating intricate patterns on fabric.' },
            { id: 23, question: 'Who unified the princely states?', options: ['Nehru', 'Patel', 'Gandhi', 'Ambedkar'], correct: 1, explanation: 'Sardar Vallabhbhai Patel, the "Iron Man of India," unified over 500 princely states into the Indian Union.' },
            { id: 24, question: 'Which monument has the Iron Pillar?', options: ['Red Fort', 'Jama Masjid', 'Kutub complex', 'Fatehpur Sikri'], correct: 2, explanation: 'The Iron Pillar, known for its rust-resistance, is located in the Qutb complex in Delhi.' },
            { id: 25, question: 'What year was the Constitution adopted?', options: ['1947', '1948', '1949', '1950'], correct: 3, explanation: 'The Indian Constitution was adopted on January 26, 1950, making India a sovereign democratic republic.' },
            { id: 26, question: 'Which emperor is known for religious tolerance?', options: ['Babur', 'Akbar', 'Shah Jahan', 'Aurangzeb'], correct: 1, explanation: 'Akbar (1556-1605) was known for his policy of religious tolerance and administrative reforms.' },
            { id: 27, question: 'What is the Quit India Movement?', options: ['1920 movement', '1930 movement', '1942 movement', '1946 movement'], correct: 2, explanation: 'The Quit India Movement (1942) demanded immediate British withdrawal from India.' },
            { id: 28, question: 'Who was Aryabhata?', options: ['General', 'Mathematician', 'Poet', 'Philosopher'], correct: 1, explanation: 'Aryabhata was a renowned mathematician and astronomer who made significant contributions to mathematics and astronomy.' },
            { id: 29, question: 'Which famous freedom fighter is called "Netaji"?', options: ['Bhagat Singh', 'Subhas Chandra Bose', 'Lala Lajpat Rai', 'Khudiram Bose'], correct: 1, explanation: 'Subhas Chandra Bose was given the title "Netaji" (meaning leader) for his revolutionary work.' },
            { id: 30, question: 'What was the 1857 Rebellion about?', options: ['Trade issues', 'Religious persecution', 'Greased cartridges and colonial rule', 'Taxation'], correct: 2, explanation: 'The 1857 Rebellion was triggered by the use of greased cartridges and widespread discontent with British rule.' },
            { id: 31, question: 'Which classical music system originated in South India?', options: ['Hindustani', 'Carnatic', 'Both', 'Neither'], correct: 1, explanation: 'Carnatic music is the classical music system that originated and developed in South India.' },
            { id: 32, question: 'Who was Chanakya?', options: ['Warrior', 'Political advisor', 'Merchant', 'Mathematician'], correct: 1, explanation: 'Chanakya was the brilliant political strategist and advisor of Chandragupta Maurya.' },
            { id: 33, question: 'What is Kathakali known for?', options: ['Folk dance', 'Facial makeup and mudras', 'Speed', 'Team performance'], correct: 1, explanation: 'Kathakali from Kerala is renowned for its elaborate facial makeup, costumes, and hand gestures (mudras).' },
            { id: 34, question: 'Which textile art form uses geometric patterns?', options: ['Madhubani', 'Warli', 'Miniature', 'Pichwai'], correct: 1, explanation: 'Warli art from Maharashtra uses simple geometric patterns and is created by the tribal Warli people.' },
            { id: 35, question: 'What does "Satyagraha" mean?', options: ['Truth alone', 'Non-violence', 'Civil disobedience', 'All of the above'], correct: 3, explanation: 'Satyagraha combines truth-telling, non-violence, and civil disobedience, Gandhi\'s philosophy of peaceful resistance.' },
            { id: 36, question: 'Who was Tansen?', options: ['Poet', 'Court musician of Akbar', 'Historian', 'Architect'], correct: 1, explanation: 'Tansen was a renowned musician and composer at Akbar\'s court, contributing significantly to Hindustani music.' },
            { id: 37, question: 'Which monument houses beautiful Buddhist murals?', options: ['Ellora', 'Ajanta', 'Barabar', 'Khandagiri'], correct: 1, explanation: 'Ajanta Caves are famous for their beautiful Buddhist murals and sculptures dating back to ancient times.' },
            { id: 38, question: 'What year did India conduct nuclear tests?', options: ['1974', '1998', '1995', '2001'], correct: 0, explanation: 'India conducted its first nuclear test in 1974, establishing itself as a nuclear power.' },
            { id: 39, question: 'Who was the first President of independent India?', options: ['Rajendra Prasad', 'Rajendra Singh', 'Radhakrishnan', 'Zakir Hussain'], correct: 0, explanation: 'Dr. Rajendra Prasad served as the first President of independent India (1950-1962).' },
            { id: 40, question: 'Which Mughal garden style is famous?', options: ['Char Bagh', 'Rose garden', 'Botanical garden', 'Rock garden'], correct: 0, explanation: '"Char Bagh" (four gardens) is the traditional Mughal garden design featuring symmetry and water channels.' },
            { id: 41, question: 'What is Bhajani art?', options: ['Dance', 'Textile printing', 'Music', 'Sculpture'], correct: 1, explanation: 'Bhajani refers to traditional textile printing and decoration techniques from various parts of India.' },
            { id: 42, question: 'Who was Nur Jahan?', options: ['Wife of Akbar', 'Wife of Jahangir', 'Poet', 'Architect'], correct: 1, explanation: 'Nur Jahan was the wife of Emperor Jahangir and wielded considerable political influence.' },
            { id: 43, question: 'Which ancient text is known as the encyclopedia of knowledge?', options: ['Vedas', 'Upanishads', 'Arthashastra', 'Puranas'], correct: 0, explanation: 'The Vedas are considered foundational texts containing vast knowledge about various subjects.' },
            { id: 44, question: 'What does "Mansabdari" system refer to?', options: ['Land grant system', 'Trade system', 'Tax system', 'Military ranking system'], correct: 3, explanation: 'Mansabdari was a grading system in the Mughal administration for military and civil officials.' },
            { id: 45, question: 'Who was the first female freedom fighter?', options: ['Sarojini Naidu', 'Kamala Mehta', 'Savitribai Phule', 'Kasturba Gandhi'], correct: 0, explanation: 'Sarojini Naidu, known as the "Nightingale of India," was an important freedom fighter and poet.' },
            { id: 46, question: 'Which monument is listed as UNESCO World Heritage Site since 1983?', options: ['Red Fort', 'Taj Mahal', 'Qutb Minar', 'Fatehpur Sikri'], correct: 1, explanation: 'The Taj Mahal was inscribed as a UNESCO World Heritage Site in 1983.' },
            { id: 47, question: 'What is the primary subject of the "Meghaduta"?', options: ['Love story', 'War narrative', 'Cloud messenger', 'Religious poem'], correct: 2, explanation: '"Meghaduta" by Kalidasa is a poem about a cloud serving as a messenger between lovers.' },
            { id: 48, question: 'Who was Shivaji?', options: ['Mughal emperor', 'Maratha warrior-king', 'Delhi Sultan', 'Buddhist monk'], correct: 1, explanation: 'Shivaji was a legendary Maratha warrior-king who resisted Mughal expansion.' },
            { id: 49, question: 'What does "Swadeshi" mean?', options: ['Foreign goods', 'Indian goods', 'Traditional goods', 'Luxury goods'], correct: 1, explanation: 'Swadeshi refers to Indian-made goods, promoted during the independence movement to boycott British goods.' },
            { id: 50, question: 'Which freedom fighter slogan "Jai Hind" is most associated with?', options: ['Gandhi', 'Nehru', 'Subhas Chandra Bose', 'Patel'], correct: 2, explanation: 'Subhas Chandra Bose popularized the slogan "Jai Hind" (Victory to India) during the independence struggle.' }
        ]
    }
};
