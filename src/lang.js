export const LANGUAGES = [
  { code: 'az', label: 'Azərbaycan' },
  { code: 'ka', label: 'ქართული' },
]

export const LOGIN_COPY = {
  az: {
    langSelectAria: 'Dil seçimi',
    title: 'Hesaba daxil ol',
    emailLabel: 'E-poçt ünvanı',
    emailPlaceholder: 'ad.soyad@gmail.com',
    passwordLabel: 'Şifrə',
    forgotPassword: 'Şifrəni unutmusan?',
    showPasswordAria: 'Şifrəni göstər',
    hidePasswordAria: 'Şifrəni gizlət',
    submit: 'Daxil ol',
    newMember: 'Yeni üzvsünüz?',
    register: 'Futbolçu qeydiyyatı',
    errorEmpty: 'Zəhmət olmasa e-poçt ünvanınızı və şifrənizi daxil edin.',
    successChecking: (email) => `${email} hesabı ilə giriş yoxlanılır.`,
  },
  ka: {
    langSelectAria: 'ენის არჩევა',
    title: 'ანგარიშში შესვლა',
    emailLabel: 'ელ-ფოსტა',
    emailPlaceholder: 'sakheli.gvari@gmail.com',
    passwordLabel: 'პაროლი',
    forgotPassword: 'დაგავიწყდა პაროლი?',
    showPasswordAria: 'პაროლის ჩვენება',
    hidePasswordAria: 'პაროლის დამალვა',
    submit: 'შესვლა',
    newMember: 'ახალი წევრი ხართ?',
    register: 'ფეხბურთელის რეგისტრაცია',
    errorEmpty: 'გთხოვთ, შეიყვანოთ ელ-ფოსტა და პაროლი.',
    successChecking: (email) => `${email} ანგარიშით შესვლა მოწმდება.`,
  },
}
