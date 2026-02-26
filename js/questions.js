const questions = [
    {
        question: "IPv4 manzili necha bitdan iborat?",
        options: ["16 bit", "32 bit", "64 bit", "128 bit"],
        answer: 1
    },
    {
        question: "C sinfidagi tarmoqning standart niqobi (maska) qanday?",
        options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.255"],
        answer: 2
    },
    {
        question: "192.168.1.0/24 tarmog'ida nechta foydalanish mumkin bo'lgan IP manzil bor?",
        options: ["254", "255", "256", "128"],
        answer: 0
    },
    {
        question: "Loopback manzili qaysi variantda to'g'ri ko'rsatilgan?",
        options: ["127.0.0.1", "192.168.0.1", "10.0.0.1", "172.16.0.1"],
        answer: 0
    },
    {
        question: "B sinfidagi IP manzillar qaysi diapazondan boshlanadi?",
        options: ["1-126", "128-191", "192-223", "224-239"],
        answer: 1
    },
    {
        question: "Subnetting (tarmoqni qismlarga bo'lish) ning asosiy maqsadi nima?",
        options: ["Tezlikni oshirish", "IP manzillarni tejash va boshqarishni osonlashtirish", "Xavfsizlikni butunlay yo'qotish", "Faqat simsiz tarmoqlar uchun"],
        answer: 1
    },
    {
        question: "255.255.255.240 niqobi (maska) / prefiks shaklida qanday yoziladi?",
        options: ["/24", "/26", "/28", "/30"],
        answer: 2
    },
    {
        question: "A sinfidagi tarmoqda standart prefiks uzunligi qancha?",
        options: ["/8", "/16", "/24", "/32"],
        answer: 0
    },
    {
        question: "Xususiy (Private) IP manzillar qaysi maqsadda ishlatiladi?",
        options: ["Internetda global marshrutlash uchun", "Lokal tarmoq ichida foydalanish uchun", "Faqat Google serverlari uchun", "WiFi paroli sifatida"],
        answer: 1
    },
    {
        question: "D sinfidagi IP manzillar nima uchun ishlatiladi?",
        options: ["Hukumat tarmoqlari uchun", "Multicast (ko'p manzilli uzatish) uchun", "Broadcast uchun", "Kelajakdagi tadqiqotlar uchun"],
        answer: 1
    },
    {
        question: "172.16.0.0 dan 172.31.255.255 gacha bo'lgan diapazon qaysi sinfga tegishli?",
        options: ["A", "B", "C", "D"],
        answer: 1
    },
    {
        question: "Broadcast manzil nima?",
        options: ["Faqat bitta xostga yuboriladigan manzil", "Tarmoqdagi barcha xostlarga ma'lumot yuborish uchun manzil", "Serverning maxfiy manzili", "Router interfeysi"],
        answer: 1
    },
    {
        question: "Gateway (shlyuz) vazifasi nima?",
        options: ["Faqat fayllarni saqlash", "Turli tarmoqlarni bir-biri bilan bog'lash", "Kompyuterni o'chirish", "IP manzilni yashirish"],
        answer: 1
    },
    {
        question: "NAT (Network Address Translation) nima uchun kerak?",
        options: ["Tarmoq tezligini cheklash", "Ichki IP manzillarni tashqi IP manzilga o'zgartirish", "Faqat o'yinlar uchun", "Kompyuterlarni jismoniy ulash"],
        answer: 1
    },
    {
        question: "DHCP serverining vazifasi nima?",
        options: ["Avtomatik IP manzil tarqatish", "Parollarni saqlash", "Internetni o'chirib qo'yish", "Video tahrirlash"],
        answer: 0
    }
];

export default questions;
