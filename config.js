// روابط Google Sheets (CSV) + روابط وضع التصميم. راجع README.md
// v114 hotfix (2026-12-07): البيانات من Publish-to-web CSVs.
// gviz كان بيرجع بيانات صح عن طريق curl لكنه مبيبعتش
// Access-Control-Allow-Origin، فمتصفح العميل مبيقدرش يقراه (CORS) —
// الموقع الحي فقد الألوان وزرار القالب. روابط النشر CORS-friendly
// (الهدف بيرجع Access-Control-Allow-Origin: *) وبتشتغل حالياً.

window.CONFIG = {

  PRODUCTS_CSV: 
"https://docs.google.com/spreadsheets/d/e/2PACX-1vSCZ66_p4K4L45omRQAYRiM-m4nkbFiwjT0_I2sSjfEYrHPvj4qikraTIoN2eZ9NNYeNmssPTs4GYQO/pub?gid=0&single=true&output=csv",

  PORTFOLIO_CSV: 
"https://docs.google.com/spreadsheets/d/e/2PACX-1vSCZ66_p4K4L45omRQAYRiM-m4nkbFiwjT0_I2sSjfEYrHPvj4qikraTIoN2eZ9NNYeNmssPTs4GYQO/pub?gid=1388737584&single=true&output=csv",

  SETTINGS_CSV: 
"https://docs.google.com/spreadsheets/d/e/2PACX-1vSCZ66_p4K4L45omRQAYRiM-m4nkbFiwjT0_I2sSjfEYrHPvj4qikraTIoN2eZ9NNYeNmssPTs4GYQO/pub?gid=1139053122&single=true&output=csv",

  DESIGN_CSV: 
"https://docs.google.com/spreadsheets/d/e/2PACX-1vSCZ66_p4K4L45omRQAYRiM-m4nkbFiwjT0_I2sSjfEYrHPvj4qikraTIoN2eZ9NNYeNmssPTs4GYQO/pub?gid=1452626871&single=true&output=csv",
   // رابط CSV لتاب Design (بعد أول حفظ، راجع README)

  NEWS_CSV: 
"https://docs.google.com/spreadsheets/d/e/2PACX-1vSCZ66_p4K4L45omRQAYRiM-m4nkbFiwjT0_I2sSjfEYrHPvj4qikraTIoN2eZ9NNYeNmssPTs4GYQO/pub?gid=1767936765&single=true&output=csv",
   // رابط CSV لتاب News (شريط الأخبار),

  VARIANTS_CSV: 
"https://docs.google.com/spreadsheets/d/e/2PACX-1vSCZ66_p4K4L45omRQAYRiM-m4nkbFiwjT0_I2sSjfEYrHPvj4qikraTIoN2eZ9NNYeNmssPTs4GYQO/pub?gid=6553256&single=true&output=csv",
   // رابط CSV لتاب Variants (أشكال المنتجات)

  CATOPT_CSV: 
"https://docs.google.com/spreadsheets/d/e/2PACX-1vSCZ66_p4K4L45omRQAYRiM-m4nkbFiwjT0_I2sSjfEYrHPvj4qikraTIoN2eZ9NNYeNmssPTs4GYQO/pub?gid=1393306076&single=true&output=csv",
   // رابط CSV لتاب CategoryOptions (خيارات التصنيفات — v113)

  ADMIN_API: "https://script.google.com/macros/s/AKfycbwyPDy7E_DGYFwCnXV3akpr8X5FbU3gt4PVW1xLxdVMQsSjUK11fsQ2YBfy5RtZHk_d/exec"     // رابط Web App من Apps Script (راجع README)

};
