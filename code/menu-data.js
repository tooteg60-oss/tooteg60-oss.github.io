/* =========================================================
   TOOT | توت — بيانات المنيو الافتراضية
   ---------------------------------------------------------
   ده الملف اللي بيظهر لكل الزوار.
   أي تعديل من لوحة "إدارة المنيو" بيتحفظ على جهازك بس،
   ولما تخلص اضغط "تحميل ملف المنيو للنشر" من اللوحة
   وارفع الملف الناتج مكان الملف ده على GitHub (code/menu-data.js).
   ========================================================= */
window.TOOT_DEFAULT = {
  "version": 4,
  "settings": {
    "name": "توت",
    "nameEn": "TOOT",
    "tagline": "جودة الملوك",
    "announcement": "",
    "whatsapp": "201207970888",
    "phone": "01207970888",
    "address": "15 ش الصومال، الكوربة، مصر الجديدة",
    "mapUrl": "",
    "hours": "",
    "openFrom": "",
    "openTo": "",
    "currency": "ج.م",
    "deliveryFee": 0,
    "zones": [],
    "minOrder": 0,
    "freeOver": 0,
    "payments": [
      "كاش عند الاستلام",
      "إنستاباي",
      "فودافون كاش"
    ],
    "facebook": "",
    "instagram": "",
    "tiktok": "",
    "reels": [],
    "adminPin": ""
  },
  "categories": [
    {
      "id": "chicken",
      "name": "فراخ"
    },
    {
      "id": "meals",
      "name": "وجبات"
    },
    {
      "id": "boxes",
      "name": "البوكسات"
    },
    {
      "id": "fatta",
      "name": "فتات"
    },
    {
      "id": "sandwich",
      "name": "ساندوتشات"
    },
    {
      "id": "fries",
      "name": "بطاطس"
    },
    {
      "id": "addons",
      "name": "إضافات"
    }
  ],
  "products": [
    {
      "id": "p1",
      "cat": "chicken",
      "name": "فرخة توت",
      "desc": "تقدم مع عدد ٢ خبز.",
      "image": "images/food-shawaya.webp",
      "badge": "الأكثر طلبًا",
      "available": true,
      "price": 0,
      "sizes": [
        {
          "name": "شواية",
          "price": 220
        },
        {
          "name": "فحم شارك",
          "price": 225
        },
        {
          "name": "فرن",
          "price": 225
        }
      ]
    },
    {
      "id": "p2",
      "cat": "chicken",
      "name": "نصف فرخة توت",
      "desc": "تقدم مع عدد ٢ خبز.",
      "image": "images/food-charcoal.webp",
      "badge": "",
      "available": true,
      "price": 0,
      "sizes": [
        {
          "name": "شواية",
          "price": 125
        },
        {
          "name": "فحم شارك",
          "price": 130
        },
        {
          "name": "فرن",
          "price": 130
        }
      ]
    },
    {
      "id": "p3",
      "cat": "chicken",
      "name": "إضافة كومبو",
      "desc": "أرز بسمتي + دقوس + طحينة.",
      "image": "images/food-tray.webp",
      "badge": "",
      "available": true,
      "price": 40,
      "sizes": []
    },
    {
      "id": "p4",
      "cat": "meals",
      "name": "صدور مشوية",
      "desc": "أرز + بطاطس + طحينة + دقوس + خبز.",
      "image": "images/food-tray.webp",
      "badge": "",
      "available": true,
      "price": 0,
      "sizes": [
        {
          "name": "٢ قطع",
          "price": 175
        },
        {
          "name": "٣ قطع",
          "price": 199
        }
      ]
    },
    {
      "id": "p32",
      "cat": "meals",
      "name": "وجبة كفتة رانش",
      "desc": "أرز + بطاطس + رانش + خبز.",
      "image": "images/food-tray.webp",
      "badge": "",
      "available": true,
      "price": 0,
      "sizes": [
        {
          "name": "٢ قطعة",
          "price": 99
        },
        {
          "name": "٣ قطع",
          "price": 125
        }
      ]
    },
    {
      "id": "p33",
      "cat": "meals",
      "name": "وجبة شيش باربكيو",
      "desc": "أرز + بطاطس + باربكيو + خبز.",
      "image": "images/food-tray.webp",
      "badge": "",
      "available": true,
      "price": 0,
      "sizes": [
        {
          "name": "٢ سيخ",
          "price": 115
        },
        {
          "name": "٣ أسياخ",
          "price": 145
        }
      ]
    },
    {
      "id": "p34",
      "cat": "meals",
      "name": "وجبة فاهيتا باربكيو",
      "desc": "أرز + بطاطس + باربكيو + خبز.",
      "image": "images/food-tray.webp",
      "badge": "",
      "available": true,
      "price": 0,
      "sizes": [
        {
          "name": "ميديام",
          "price": 150
        },
        {
          "name": "لارج",
          "price": 199
        }
      ]
    },
    {
      "id": "p35",
      "cat": "boxes",
      "name": "بوكس الملك",
      "desc": "٣ سندوتشات كفتة رانش.",
      "image": "images/food-wrap.webp",
      "badge": "",
      "available": true,
      "price": 115,
      "sizes": []
    },
    {
      "id": "p36",
      "cat": "boxes",
      "name": "بوكس ميكس الملوك",
      "desc": "٢ كفتة رانش + ١ شيش باربكيو.",
      "image": "images/food-wrap.webp",
      "badge": "",
      "available": true,
      "price": 150,
      "sizes": []
    },
    {
      "id": "p37",
      "cat": "boxes",
      "name": "بوكس توت الملكي",
      "desc": "٢ شيش باربكيو + ١ فاهيتا باربكيو.",
      "image": "images/food-wrap.webp",
      "badge": "جديد",
      "available": true,
      "price": 200,
      "sizes": []
    },
    {
      "id": "p5",
      "cat": "fatta",
      "name": "فتة كريمي",
      "desc": "قطع الخبز المقرمش والأرز البسمتي مع قطع الفراخ المشوية مع صوص الكريمي المميز.",
      "image": "images/food-fatta.webp",
      "badge": "",
      "available": true,
      "price": 150,
      "sizes": []
    },
    {
      "id": "p6",
      "cat": "fatta",
      "name": "فتة شيدر",
      "desc": "قطع الخبز المقرمش والأرز البسمتي مع قطع الفراخ المشوية مع صوص الشيدر المميز.",
      "image": "images/food-fatta.webp",
      "badge": "",
      "available": true,
      "price": 150,
      "sizes": []
    },
    {
      "id": "p7",
      "cat": "fatta",
      "name": "فتة بيج تيستي",
      "desc": "قطع الخبز المقرمش والأرز البسمتي مع قطع الفراخ المشوية مع صوص البيج تيستي المميز.",
      "image": "images/food-fatta.webp",
      "badge": "",
      "available": true,
      "price": 150,
      "sizes": []
    },
    {
      "id": "p8",
      "cat": "fatta",
      "name": "فتة باربكيو",
      "desc": "قطع الخبز المقرمش والأرز البسمتي مع قطع الفراخ المشوية مع صوص الباربكيو المميز.",
      "image": "images/food-fatta.webp",
      "badge": "",
      "available": true,
      "price": 150,
      "sizes": []
    },
    {
      "id": "p9",
      "cat": "fatta",
      "name": "فتة ديناميت",
      "desc": "قطع الخبز المقرمش والأرز البسمتي مع قطع الفراخ المشوية مع صوص الديناميت الحار.",
      "image": "images/food-fatta.webp",
      "badge": "حار",
      "available": true,
      "price": 150,
      "sizes": []
    },
    {
      "id": "p10",
      "cat": "sandwich",
      "name": "بطاطس كاتشب مايونيز",
      "desc": "أصابع البطاطس المقلية مع قطع خضار فريش وصوص كاتشب ومايونيز.",
      "image": "images/food-wrap.webp",
      "badge": "",
      "available": true,
      "price": 40,
      "sizes": []
    },
    {
      "id": "p38",
      "cat": "sandwich",
      "name": "ساندوتش كفتة رانش",
      "desc": "تقدم في عيش شامي مع صوص الرانش المميز.",
      "image": "images/food-wrap.webp",
      "badge": "",
      "available": true,
      "price": 45,
      "sizes": []
    },
    {
      "id": "p39",
      "cat": "sandwich",
      "name": "ساندوتش شيش باربكيو",
      "desc": "قطع الشيش مغطاة بصوص الباربكيو المميز مع الخضار الطازج.",
      "image": "images/food-wrap.webp",
      "badge": "",
      "available": true,
      "price": 89,
      "sizes": []
    },
    {
      "id": "p40",
      "cat": "sandwich",
      "name": "ساندوتش فاهيتا باربكيو",
      "desc": "قطع الفاهيتا مغطاة بصوص الباربكيو المميز مع قطع الخضار الطازج.",
      "image": "images/food-wrap.webp",
      "badge": "",
      "available": true,
      "price": 99,
      "sizes": []
    },
    {
      "id": "p11",
      "cat": "sandwich",
      "name": "ساندوتش موتزريلا",
      "desc": "قطع الفراخ المشوية مغطاة بطبقة من جبنة الموتزريلا الذائبة وقطع الخضار الطازج.",
      "image": "images/food-wrap.webp",
      "badge": "",
      "available": true,
      "price": 99,
      "sizes": []
    },
    {
      "id": "p12",
      "cat": "sandwich",
      "name": "ساندوتش شيدر",
      "desc": "قطع الفراخ المشوية مغطاة بصوص الشيدر المميز مع قطع الخضار الطازج.",
      "image": "images/food-wrap.webp",
      "badge": "",
      "available": true,
      "price": 99,
      "sizes": []
    },
    {
      "id": "p13",
      "cat": "sandwich",
      "name": "ساندوتش ديناميت",
      "desc": "قطع الفراخ المشوية مغطاة بصوص الديناميت المميز مع قطع الخضار الطازج.",
      "image": "images/food-wrap.webp",
      "badge": "حار",
      "available": true,
      "price": 99,
      "sizes": []
    },
    {
      "id": "p14",
      "cat": "sandwich",
      "name": "ساندوتش باربكيو",
      "desc": "قطع الفراخ المشوية مغطاة بصوص الباربكيو المميز مع قطع الخضار الطازج.",
      "image": "images/food-wrap.webp",
      "badge": "",
      "available": true,
      "price": 99,
      "sizes": []
    },
    {
      "id": "p15",
      "cat": "sandwich",
      "name": "ساندوتش سموكي فاير",
      "desc": "قطع الفراخ المشوية مغطاة بصوص السموكي فاير المميز مع قطع الخضار الطازج.",
      "image": "images/food-wrap.webp",
      "badge": "",
      "available": true,
      "price": 99,
      "sizes": []
    },
    {
      "id": "p16",
      "cat": "fries",
      "name": "بطاطس توابل",
      "desc": "البطاطس المقلية مع توابل توت المميزة.",
      "image": "images/food-fries.webp",
      "badge": "",
      "available": true,
      "price": 40,
      "sizes": []
    },
    {
      "id": "p17",
      "cat": "fries",
      "name": "بطاطس شيدر",
      "desc": "البطاطس المقلية مع قطع الفراخ المشوية وصوص الشيدر المميز.",
      "image": "images/food-fries.webp",
      "badge": "",
      "available": true,
      "price": 145,
      "sizes": []
    },
    {
      "id": "p18",
      "cat": "fries",
      "name": "بطاطس باربكيو",
      "desc": "البطاطس المقلية مع قطع الفراخ المشوية وصوص الباربكيو المميز.",
      "image": "images/food-fries.webp",
      "badge": "",
      "available": true,
      "price": 145,
      "sizes": []
    },
    {
      "id": "p19",
      "cat": "fries",
      "name": "بطاطس رانش",
      "desc": "البطاطس المقلية مع قطع الفراخ المشوية وصوص الرانش المميز.",
      "image": "images/food-fries.webp",
      "badge": "",
      "available": true,
      "price": 145,
      "sizes": []
    },
    {
      "id": "p20",
      "cat": "fries",
      "name": "بطاطس سويت شيلي",
      "desc": "البطاطس المقلية مع قطع الفراخ المشوية وصوص السويت شيلي المميز.",
      "image": "images/food-fries.webp",
      "badge": "",
      "available": true,
      "price": 145,
      "sizes": []
    },
    {
      "id": "p21",
      "cat": "addons",
      "name": "أرز بسمتي",
      "desc": "",
      "image": "",
      "badge": "",
      "available": true,
      "price": 30,
      "sizes": []
    },
    {
      "id": "p22",
      "cat": "addons",
      "name": "طحينة",
      "desc": "",
      "image": "",
      "badge": "",
      "available": true,
      "price": 15,
      "sizes": []
    },
    {
      "id": "p23",
      "cat": "addons",
      "name": "دقوس",
      "desc": "",
      "image": "",
      "badge": "",
      "available": true,
      "price": 15,
      "sizes": []
    },
    {
      "id": "p24",
      "cat": "addons",
      "name": "كاتشب",
      "desc": "",
      "image": "",
      "badge": "",
      "available": true,
      "price": 15,
      "sizes": []
    },
    {
      "id": "p25",
      "cat": "addons",
      "name": "صوص شيدر",
      "desc": "",
      "image": "",
      "badge": "",
      "available": true,
      "price": 30,
      "sizes": []
    },
    {
      "id": "p26",
      "cat": "addons",
      "name": "صوص باربكيو",
      "desc": "",
      "image": "",
      "badge": "",
      "available": true,
      "price": 30,
      "sizes": []
    },
    {
      "id": "p27",
      "cat": "addons",
      "name": "صوص سويت شيلي",
      "desc": "",
      "image": "",
      "badge": "",
      "available": true,
      "price": 30,
      "sizes": []
    },
    {
      "id": "p28",
      "cat": "addons",
      "name": "صوص رانش",
      "desc": "",
      "image": "",
      "badge": "",
      "available": true,
      "price": 30,
      "sizes": []
    },
    {
      "id": "p29",
      "cat": "addons",
      "name": "٥ قطع خبز",
      "desc": "",
      "image": "",
      "badge": "",
      "available": true,
      "price": 25,
      "sizes": []
    },
    {
      "id": "p30",
      "cat": "addons",
      "name": "مياه معدنية",
      "desc": "",
      "image": "images/food-drinks.svg",
      "badge": "",
      "available": true,
      "price": 15,
      "sizes": []
    },
    {
      "id": "p31",
      "cat": "addons",
      "name": "مياه غازية",
      "desc": "",
      "image": "images/food-drinks.svg",
      "badge": "",
      "available": true,
      "price": 25,
      "sizes": []
    }
  ]
};
