// روابط Google Sheets (CSV) + روابط وضع التصميم. راجع README.md
// v114 fix (2026-12-06): البيانات من gviz بدل Publish-to-web — روابط النشر
// كانت بترجع 400 / بيانات قديمة، فالموقع كان شايف التصنيف الفرعي فاضي
// لمنتج wa-283ade03 وبيخفي الألوان وزرار القالب. gviz بيقرا نفس الشيت
// ونفس التابات مباشرة وبيشتغل بثبات.

window.CONFIG = {

  PRODUCTS_CSV: 
"https://docs.google.com/spreadsheets/d/1sTECr2HV9DmhWv69lvvsGP8eZc3X8rOEzfk4rfaLHRs/gviz/tq?tqx=out:csv&sheet=Products",

  PORTFOLIO_CSV: 
"https://docs.google.com/spreadsheets/d/1sTECr2HV9DmhWv69lvvsGP8eZc3X8rOEzfk4rfaLHRs/gviz/tq?tqx=out:csv&sheet=Portfolio",

  SETTINGS_CSV: 
"https://docs.google.com/spreadsheets/d/1sTECr2HV9DmhWv69lvvsGP8eZc3X8rOEzfk4rfaLHRs/gviz/tq?tqx=out:csv&sheet=Settings",

  DESIGN_CSV: 
"https://docs.google.com/spreadsheets/d/1sTECr2HV9DmhWv69lvvsGP8eZc3X8rOEzfk4rfaLHRs/gviz/tq?tqx=out:csv&sheet=Design",
   // رابط CSV لتاب Design (بعد أول حفظ، راجع README)

  NEWS_CSV: 
"https://docs.google.com/spreadsheets/d/1sTECr2HV9DmhWv69lvvsGP8eZc3X8rOEzfk4rfaLHRs/gviz/tq?tqx=out:csv&sheet=News",
   // رابط CSV لتاب News (شريط الأخبار),

  VARIANTS_CSV: 
"https://docs.google.com/spreadsheets/d/1sTECr2HV9DmhWv69lvvsGP8eZc3X8rOEzfk4rfaLHRs/gviz/tq?tqx=out:csv&sheet=Variants",
   // رابط CSV لتاب Variants (أشكال المنتجات)

  CATOPT_CSV: 
"https://docs.google.com/spreadsheets/d/1sTECr2HV9DmhWv69lvvsGP8eZc3X8rOEzfk4rfaLHRs/gviz/tq?tqx=out:csv&sheet=CategoryOptions",
   // رابط CSV لتاب CategoryOptions (خيارات التصنيفات — v113)

  ADMIN_API: "https://script.google.com/macros/s/AKfycbwyPDy7E_DGYFwCnXV3akpr8X5FbU3gt4PVW1xLxdVMQsSjUK11fsQ2YBfy5RtZHk_d/exec"     // رابط Web App من Apps Script (راجع README)

};
