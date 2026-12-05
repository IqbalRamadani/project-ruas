import type { Dictionary } from "./id";

export const ar: Dictionary = {
  siteName: "بنك أسئلة الاختبار النهائي",
  tagline: "مجموعة أسئلة الاختبار النهائي لقسم علوم الحديث وقسم الأحوال الشخصية الإسلامية.",
  nav: {
    exams: "الأسئلة",
    donate: "ادعم المطوّر",
    login: "تسجيل الدخول",
    register: "إنشاء حساب",
    logout: "تسجيل الخروج",
    dashboard: "لوحة التحكم",
  },
  language: { label: "اللغة", id: "Indonesia", ar: "العربية" },
  auth: {
    loginTitle: "تسجيل الدخول",
    registerTitle: "إنشاء حساب",
    name: "الاسم",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    passwordHint: "8 أحرف على الأقل.",
    loginSubmit: "دخول",
    registerSubmit: "إنشاء الحساب",
    toRegister: "ليس لديك حساب؟",
    toLogin: "لديك حساب بالفعل؟",
    noReset: "نسيت كلمة المرور؟ تواصل مع المشرف لإعادة تعيينها.",
    pending: "جارٍ المعالجة…",
    errors: {
      invalid: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
      exists: "هذا البريد الإلكتروني مسجّل مسبقًا.",
      passwordLength: "يجب ألا تقل كلمة المرور عن 8 أحرف.",
      tooMany: "محاولات كثيرة. حاول لاحقًا.",
      banned: "هذا الحساب موقوف.",
      generic: "حدث خطأ. حاول مرة أخرى.",
    },
  },
  dashboard: { title: "لوحة التحكم", signedInAs: "تم تسجيل الدخول باسم" },
  admin: { title: "الإدارة" },
};
