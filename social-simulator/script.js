// ตัวแปรเก็บค่าสถิติเริ่มต้น
let stats = {
    budget: 50,
    approval: 50,
    air: 50
};

// ฐานข้อมูลเหตุการณ์ (คุณสามารถเพิ่มหรือแก้ตรงนี้ได้เรื่อยๆ)
const events = [
    {
        title: "🏭 โรงงานปล่อยควันดำ",
        description: "ชาวบ้านร้องเรียนว่ามีโรงงานชานเมืองแอบปล่อยควันพิษตอนกลางคืน ท่านผู้ว่าฯ จะทำอย่างไร?",
        choices: [
            { text: "สั่งปรับและสั่งปิดชั่วคราว!", effects: { budget: 10, approval: 10, air: 20 } },
            { text: "แค่ส่งจดหมายตักเตือน (เกรงใจนายทุน)", effects: { budget: 20, approval: -15, air: -20 } }
        ]
    },
    {
        title: "🚗 ปัญหาจราจรติดขัด",
        description: "รถติดหนักมาก ควันไอเสียฟุ้งเต็มเมือง!",
        choices: [
            { text: "อุดหนุนค่ารถเมล์ฟรี 1 เดือน", effects: { budget: -20, approval: 20, air: 10 } },
            { text: "ช่างมัน ให้ประชาชนทนเอา", effects: { budget: 0, approval: -20, air: -10 } }
        ]
    }
];

let currentEventIndex = 0;

// ฟังก์ชันอัปเดตหน้าจอ
function updateUI() {
    document.getElementById('budget').innerText = stats.budget;
    document.getElementById('approval').innerText = stats.approval;
    document.getElementById('air').innerText = stats.air;
}

// ฟังก์ชันดึงเหตุการณ์มาแสดง
function loadEvent() {
    if (currentEventIndex >= events.length) {
        document.getElementById('event-title').innerText = "🎉 จบเกม!";
        document.getElementById('event-desc').innerText = "คุณรอดชีวิตจากการเป็นผู้ว่าฯ แล้ว!";
        document.querySelector('.choices').style.display = 'none';
        return;
    }

    const currentEvent = events[currentEventIndex];
    document.getElementById('event-title').innerText = currentEvent.title;
    document.getElementById('event-desc').innerText = currentEvent.description;
    document.getElementById('btn-choice1').innerText = currentEvent.choices[0].text;
    document.getElementById('btn-choice2').innerText = currentEvent.choices[1].text;
}

// ฟังก์ชันเมื่อผู้เล่นกดเลือกปุ่ม
function makeChoice(choiceIndex) {
    const currentEvent = events[currentEventIndex];
    const effects = currentEvent.choices[choiceIndex].effects;

    // คำนวณผลกระทบ
    stats.budget += effects.budget;
    stats.approval += effects.approval;
    stats.air += effects.air;

    // จำกัดไม่ให้ค่าเกิน 100 หรือต่ำกว่า 0
    stats.budget = Math.max(0, Math.min(100, stats.budget));
    stats.approval = Math.max(0, Math.min(100, stats.approval));
    stats.air = Math.max(0, Math.min(100, stats.air));

    updateUI();

    // เช็ค Game Over
    if (stats.budget === 0 || stats.approval === 0 || stats.air === 0) {
        document.getElementById('event-title').innerText = "💀 GAME OVER";
        document.getElementById('event-desc').innerText = "ค่าสถานะของคุณลดลงเหลือ 0 ประชาชนขับไล่คุณออกจากการเป็นผู้ว่าฯ แล้ว!";
        document.querySelector('.choices').style.display = 'none';
        return;
    }

    // ไปเหตุการณ์ต่อไป
    currentEventIndex++;
    loadEvent();
}

// เริ่มเกมครั้งแรก
updateUI();
loadEvent();