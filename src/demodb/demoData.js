// Futbol Klubu İdarəetmə Sistemi - DEMO DATA
// ER diaqramındakı 17 cədvələ uyğundur. Bütün FK əlaqələri bir-biri ilə uyğundur.
// Demo parol (hamısı üçün): "Demo1234!"  (password_hash dəyərləri saxtadır)

const FAKE_HASH = "$2b$10$demoDemoDemoDemoDemoDemoOeXampleHashForTestingOnly000";

export const users = [
  { id: 1, email: "admin@futbolklubu.az", phone: "+994502000001", password_hash: FAKE_HASH, role: "admin", is_active: true, last_login_at: "2026-11-28T08:15:00Z", created_at: "2025-08-20T09:00:00Z" },
  { id: 2, email: "elcin.memmedov@futbolklubu.az", phone: "+994502000002", password_hash: FAKE_HASH, role: "trainer", is_active: true, last_login_at: "2026-11-27T17:40:00Z", created_at: "2025-08-25T09:00:00Z" },
  { id: 3, email: "resad.aliyev@futbolklubu.az", phone: "+994512000003", password_hash: FAKE_HASH, role: "trainer", is_active: true, last_login_at: "2026-11-27T18:05:00Z", created_at: "2025-08-25T09:10:00Z" },
  { id: 4, email: "kamran.huseynov@futbolklubu.az", phone: "+994552000004", password_hash: FAKE_HASH, role: "trainer", is_active: true, last_login_at: "2026-11-26T19:20:00Z", created_at: "2025-08-25T09:20:00Z" },
  { id: 5, email: "leyla.hesenova@futbolklubu.az", phone: "+994702000005", password_hash: FAKE_HASH, role: "accountant", is_active: true, last_login_at: "2026-11-28T09:00:00Z", created_at: "2025-08-26T10:00:00Z" },
  { id: 6, email: "kenan.ehmedov@mail.az", phone: "+994772000006", password_hash: FAKE_HASH, role: "player", is_active: true, last_login_at: "2026-11-25T20:10:00Z", created_at: "2025-09-02T12:00:00Z" },
  { id: 7, email: "emin.seferov@mail.az", phone: "+994502000007", password_hash: FAKE_HASH, role: "player", is_active: true, last_login_at: "2026-11-24T21:30:00Z", created_at: "2025-09-02T12:30:00Z" },
  { id: 8, email: "revan.cferov@mail.az", phone: "+994552000008", password_hash: FAKE_HASH, role: "player", is_active: true, last_login_at: "2026-11-26T22:00:00Z", created_at: "2025-09-03T13:00:00Z" },
];

export const refresh_tokens = [
  { id: 1, user_id: 1, token_hash: "rt_9f2a71c0b3e84d56a1", expires_at: "2026-12-28T08:15:00Z", revoked: false },
  { id: 2, user_id: 2, token_hash: "rt_41bd0e7a92c35f18d4", expires_at: "2026-12-27T17:40:00Z", revoked: false },
  { id: 3, user_id: 5, token_hash: "rt_c83e5a1f7d2049b6e0", expires_at: "2026-12-28T09:00:00Z", revoked: false },
  { id: 4, user_id: 3, token_hash: "rt_07d6b2e94a1c38f5a7", expires_at: "2026-11-20T18:05:00Z", revoked: true },
];

export const trainers = [
  { id: 1, user_id: 2, full_name: "Elçin Məmmədov", phone: "+994502000002", is_active: true, created_at: "2025-08-25T09:00:00Z" },
  { id: 2, user_id: 3, full_name: "Rəşad Əliyev", phone: "+994512000003", is_active: true, created_at: "2025-08-25T09:10:00Z" },
  { id: 3, user_id: 4, full_name: "Kamran Hüseynov", phone: "+994552000004", is_active: true, created_at: "2025-08-25T09:20:00Z" },
];

export const teams = [
  { id: 1, trainer_id: 1, name: "U-10 Şahinlər", age_group: "U10", monthly_fee: 40.0, is_active: true, created_at: "2025-08-30T10:00:00Z" },
  { id: 2, trainer_id: 2, name: "U-12 Qartallar", age_group: "U12", monthly_fee: 50.0, is_active: true, created_at: "2025-08-30T10:10:00Z" },
  { id: 3, trainer_id: 3, name: "U-14 Aslanlar", age_group: "U14", monthly_fee: 60.0, is_active: true, created_at: "2025-08-30T10:20:00Z" },
];

export const players = [
  // U10 Şahinlər
  { id: 1, user_id: null, team_id: 1, full_name: "Murad Əliyev", birth_date: "2016-03-12", phone: null, parent_name: "Samir Əliyev", parent_phone: "+994501112233", status: "active", registered_at: "2025-09-01T11:00:00Z" },
  { id: 2, user_id: null, team_id: 1, full_name: "Tural Həsənov", birth_date: "2015-07-21", phone: null, parent_name: "Vüqar Həsənov", parent_phone: "+994512223344", status: "active", registered_at: "2025-09-01T11:10:00Z" },
  { id: 3, user_id: null, team_id: 1, full_name: "Elvin Quliyev", birth_date: "2016-11-02", phone: null, parent_name: "Fuad Quliyev", parent_phone: "+994553334455", status: "active", registered_at: "2025-09-02T11:00:00Z" },
  { id: 4, user_id: null, team_id: 1, full_name: "Rüstəm Məmmədov", birth_date: "2015-12-30", phone: null, parent_name: "Elnur Məmmədov", parent_phone: "+994704445566", status: "active", registered_at: "2026-01-15T11:00:00Z" },
  // U12 Qartallar
  { id: 5, user_id: 6, team_id: 2, full_name: "Kenan Gasanov", birth_date: "2003-01-01", phone: "+995568010203", parent_name: "g", parent_phone: "+995568112233", status: "active", registered_at: "2025-09-02T12:00:00Z" },
  { id: 6, user_id: null, team_id: 2, full_name: "Orxan Bağırov", birth_date: "2014-02-09", phone: null, parent_name: "Ramil Bağırov", parent_phone: "+994506667788", status: "injured", registered_at: "2025-09-02T12:15:00Z" },
  { id: 7, user_id: 7, team_id: 2, full_name: "Emin Səfərov", birth_date: "2013-09-25", phone: "+994502000007", parent_name: "Zaur Səfərov", parent_phone: "+994517778899", status: "active", registered_at: "2025-09-02T12:30:00Z" },
  { id: 8, user_id: null, team_id: 2, full_name: "Ülvi Nəsirov", birth_date: "2014-08-14", phone: null, parent_name: "Natiq Nəsirov", parent_phone: "+994558889900", status: "active", registered_at: "2025-09-05T12:00:00Z" },
  // U14 Aslanlar
  { id: 9, user_id: 8, team_id: 3, full_name: "Rəvan Cəfərov", birth_date: "2011-04-03", phone: "+994552000008", parent_name: "Cavid Cəfərov", parent_phone: "+994709990011", status: "active", registered_at: "2025-09-03T13:00:00Z" },
  { id: 10, user_id: null, team_id: 3, full_name: "Samir İsmayılov", birth_date: "2012-01-27", phone: null, parent_name: "Anar İsmayılov", parent_phone: "+994501001122", status: "active", registered_at: "2025-09-03T13:10:00Z" },
  { id: 11, user_id: null, team_id: 3, full_name: "Nicat Rzayev", birth_date: "2011-10-16", phone: null, parent_name: "İlqar Rzayev", parent_phone: "+994772112233", status: "active", registered_at: "2025-09-04T13:00:00Z" },
  { id: 12, user_id: null, team_id: 3, full_name: "Fərid Abdullayev", birth_date: "2012-06-08", phone: null, parent_name: "Tahir Abdullayev", parent_phone: "+994513223344", status: "active", registered_at: "2025-09-04T13:20:00Z" },
];

export const player_team_history = [
  { id: 1, player_id: 1, team_id: 1, changed_by: 1, start_date: "2025-09-01", end_date: null },
  { id: 2, player_id: 2, team_id: 1, changed_by: 1, start_date: "2025-09-01", end_date: null },
  { id: 3, player_id: 3, team_id: 1, changed_by: 1, start_date: "2025-09-02", end_date: null },
  { id: 4, player_id: 4, team_id: 1, changed_by: 1, start_date: "2026-01-15", end_date: null },
  { id: 5, player_id: 5, team_id: 2, changed_by: 1, start_date: "2025-09-02", end_date: null },
  { id: 6, player_id: 6, team_id: 2, changed_by: 1, start_date: "2025-09-02", end_date: null },
  { id: 7, player_id: 7, team_id: 2, changed_by: 1, start_date: "2025-09-02", end_date: null },
  { id: 8, player_id: 8, team_id: 1, changed_by: 1, start_date: "2025-09-05", end_date: "2026-08-31" }, // U10 → U12 keçid
  { id: 9, player_id: 8, team_id: 2, changed_by: 1, start_date: "2026-09-01", end_date: null },
  { id: 10, player_id: 9, team_id: 3, changed_by: 1, start_date: "2025-09-03", end_date: null },
  { id: 11, player_id: 10, team_id: 3, changed_by: 1, start_date: "2025-09-03", end_date: null },
  { id: 12, player_id: 11, team_id: 3, changed_by: 1, start_date: "2025-09-04", end_date: null },
  { id: 13, player_id: 12, team_id: 3, changed_by: 1, start_date: "2025-09-04", end_date: null },
];

export const trainings = [
  { id: 1, team_id: 1, created_by: 2, start_time: "2026-11-17T16:00:00Z", end_time: "2026-11-17T17:30:00Z", location: "Gardabani Stadionu, Gardabani", status: "completed", jersey_color: "Qırmızı", jersey_hex: "#D62828", shorts_color: "Qara", shorts_hex: "#1B1F24", trainer_note: "Topa nəzarət və qısa ötürmələr üzərində işləndi.", created_at: "2026-11-10T09:00:00Z" },
  { id: 2, team_id: 1, created_by: 3, start_time: "2026-11-18T17:00:00Z", end_time: "2026-11-18T18:30:00Z", location: "Gardabani Stadionu, Gardabani", status: "completed", jersey_color: "Ağ", jersey_hex: "#FFFFFF", shorts_color: "Qırmızı", shorts_hex: "#D62828", trainer_note: "Fiziki hazırlıq və sürət testləri keçirildi.", created_at: "2026-11-10T09:05:00Z" },
  { id: 3, team_id: 3, created_by: 4, start_time: "2026-11-19T18:00:00Z", end_time: "2026-11-19T19:30:00Z", location: "Gardabani Stadionu, Gardabani", status: "completed", jersey_color: "Qara", jersey_hex: "#1B1F24", shorts_color: "Qara", shorts_hex: "#1B1F24", trainer_note: "Müdafiə xəttinin mövqe oyunu təhlil olundu.", created_at: "2026-11-10T09:10:00Z" },
  { id: 4, team_id: 1, created_by: 2, start_time: "2026-11-24T16:00:00Z", end_time: "2026-11-24T17:30:00Z", location: "Gardabani Stadionu, Gardabani", status: "cancelled", jersey_color: "Qırmızı", jersey_hex: "#D62828", shorts_color: "Ağ", shorts_hex: "#FFFFFF", trainer_note: "Hava şəraiti ilə əlaqədar məşq təxirə salındı.", created_at: "2026-11-17T09:00:00Z" },
  { id: 5, team_id: 3, created_by: 2, start_time: "2026-12-01T16:00:00Z", end_time: "2026-12-01T17:30:00Z", location: "Gardabani Stadionu, Gardabani", status: "scheduled", jersey_color: "Qırmızı", jersey_hex: "#D62828", shorts_color: "Qara", shorts_hex: "#1B1F24", trainer_note: "Məşqdən 15 dəqiqə əvvəl meydançada olun. Su və qoruyucu qalxan mütləqdir.", created_at: "2026-11-24T09:00:00Z" },
  { id: 6, team_id: 2, created_by: 3, start_time: "2026-12-02T17:00:00Z", end_time: "2026-12-02T18:30:00Z", location: "Gardabani Stadionu, Gardabani", status: "scheduled", jersey_color: "Qırmızı", jersey_hex: "#D62828", shorts_color: "Ağ", shorts_hex: "#FFFFFF", trainer_note: "Standart vəziyyətlər və qapıya zərbələr üzərində işlənəcək. Qoruyucu qalxan gətirin.", created_at: "2026-11-24T09:05:00Z" },
  { id: 7, team_id: 3, created_by: 4, start_time: "2026-12-03T18:00:00Z", end_time: "2026-12-03T19:30:00Z", location: "Gardabani Stadionu, Gardabani", status: "scheduled", jersey_color: "Göy", jersey_hex: "#1D4ED8", shorts_color: "Ağ", shorts_hex: "#FFFFFF", trainer_note: "Taktiki pressinq və cinah hücumları məşqi.", created_at: "2026-11-24T09:10:00Z" },
  { id: 8, team_id: 2, created_by: 3, start_time: "2026-12-05T17:00:00Z", end_time: "2026-12-05T18:30:00Z", location: "Gardabani Stadionu, Gardabani", status: "scheduled", jersey_color: "Qara", jersey_hex: "#1B1F24", shorts_color: "Qırmızı", shorts_hex: "#D62828", trainer_note: "Oyun öncəsi yüngül taktiki hazırlıq və heyət seçimi.", created_at: "2026-11-26T09:00:00Z" },
];

export const training_attendance = [
  // Məşq 1 - U10
  { id: 1, training_id: 1, player_id: 1, marked_by: 2, present: true, marked_at: "2026-11-17T17:35:00Z" },
  { id: 2, training_id: 1, player_id: 2, marked_by: 2, present: true, marked_at: "2026-11-17T17:35:00Z" },
  { id: 3, training_id: 1, player_id: 3, marked_by: 2, present: false, marked_at: "2026-11-17T17:35:00Z" },
  { id: 4, training_id: 1, player_id: 4, marked_by: 2, present: true, marked_at: "2026-11-17T17:35:00Z" },
  // Məşq 2 - U12
  { id: 5, training_id: 2, player_id: 5, marked_by: 3, present: true, marked_at: "2026-11-18T18:35:00Z" },
  { id: 6, training_id: 2, player_id: 6, marked_by: 3, present: false, marked_at: "2026-11-18T18:35:00Z" },
  { id: 7, training_id: 2, player_id: 7, marked_by: 3, present: true, marked_at: "2026-11-18T18:35:00Z" },
  { id: 8, training_id: 2, player_id: 8, marked_by: 3, present: true, marked_at: "2026-11-18T18:35:00Z" },
  // Məşq 3 - U14
  { id: 9, training_id: 3, player_id: 9, marked_by: 4, present: true, marked_at: "2026-11-19T19:35:00Z" },
  { id: 10, training_id: 3, player_id: 10, marked_by: 4, present: true, marked_at: "2026-11-19T19:35:00Z" },
  { id: 11, training_id: 3, player_id: 11, marked_by: 4, present: true, marked_at: "2026-11-19T19:35:00Z" },
  { id: 12, training_id: 3, player_id: 12, marked_by: 4, present: false, marked_at: "2026-11-19T19:35:00Z" },
];

export const matches = [
  { id: 1, team_id: 2, created_by: 3, opponent: "Sabah Akademiyası", match_time: "2026-11-21T12:00:00Z", location: "Gardabani Stadionu, Gardabani", type: "friendly", status: "completed", jersey_color: "Ağ", jersey_hex: "#FFFFFF", shorts_color: "Qara", shorts_hex: "#1B1F24", trainer_note: "Yaxşı komanda oyunu göstərdik, əks-hücumlar uğurlu oldu.", created_at: "2026-11-10T10:00:00Z" },
  { id: 2, team_id: 3, created_by: 4, opponent: "Qarabağ Gənclər", match_time: "2026-11-22T14:00:00Z", location: "Gardabani Stadionu, Gardabani", type: "league", status: "completed", jersey_color: "Qırmızı", jersey_hex: "#D62828", shorts_color: "Qırmızı", shorts_hex: "#D62828", trainer_note: "Çətin oyunda xarakter göstərdik, nizam-intizam əla idi.", created_at: "2026-11-10T10:10:00Z" },
  { id: 3, team_id: 1, created_by: 2, opponent: "Zirə FK Uşaq Məktəbi", match_time: "2026-12-06T11:00:00Z", location: "Gardabani Stadionu, Gardabani", type: "friendly", status: "scheduled", jersey_color: "Qırmızı", jersey_hex: "#D62828", shorts_color: "Ağ", shorts_hex: "#FFFFFF", trainer_note: "Oyundan 45 dəqiqə əvvəl stadionda toplanış. Bütün futbolçulara şans veriləcək.", created_at: "2026-11-24T10:00:00Z" },
  { id: 4, team_id: 3, created_by: 4, opponent: "Kəpəz Gənclər", match_time: "2026-12-13T14:00:00Z", location: "Gardabani Stadionu, Gardabani", type: "league", status: "scheduled", jersey_color: "Ağ", jersey_hex: "#FFFFFF", shorts_color: "Qırmızı", shorts_hex: "#D62828", trainer_note: "Liqa oyunu üçün tam heyət və yüksək konsentrasiya tələb olunur.", created_at: "2026-11-24T10:10:00Z" },
  { id: 5, team_id: 2, created_by: 3, opponent: "Neftçi U-12", match_time: "2026-12-07T15:00:00Z", location: "Gardabani Stadionu, Gardabani", type: "league", status: "scheduled", jersey_color: "Qırmızı", jersey_hex: "#D62828", shorts_color: "Ağ", shorts_hex: "#FFFFFF", trainer_note: "Oyundan 40 dəqiqə əvvəl geyinib hazır olun. Rəqibin cinah hücumlarına diqqət yetirəcəyik.", created_at: "2026-11-26T10:00:00Z" },
];

export const match_squad = [
  // Matç 1 - U12 (4 saylı oyunçu U10-dan əlavə olunub)
  { id: 1, match_id: 1, player_id: 5, source_team_id: 2, added_by: 3, role: "starter", attended: true, goals: 2, assists: 1, added_at: "2026-11-19T10:00:00Z" },
  { id: 2, match_id: 1, player_id: 6, source_team_id: 2, added_by: 3, role: "starter", attended: false, goals: 0, assists: 0, added_at: "2026-11-19T10:00:00Z" },
  { id: 3, match_id: 1, player_id: 7, source_team_id: 2, added_by: 3, role: "starter", attended: true, goals: 1, assists: 2, added_at: "2026-11-19T10:00:00Z" },
  { id: 4, match_id: 1, player_id: 8, source_team_id: 2, added_by: 3, role: "substitute", attended: true, goals: 0, assists: 1, added_at: "2026-11-19T10:00:00Z" },
  { id: 5, match_id: 1, player_id: 4, source_team_id: 1, added_by: 3, role: "substitute", attended: true, goals: 1, assists: 0, added_at: "2026-11-19T10:05:00Z" },
  // Matç 2 - U14
  { id: 6, match_id: 2, player_id: 9, source_team_id: 3, added_by: 4, role: "starter", attended: true, goals: 1, assists: 1, added_at: "2026-11-20T10:00:00Z" },
  { id: 7, match_id: 2, player_id: 10, source_team_id: 3, added_by: 4, role: "starter", attended: true, goals: 2, assists: 0, added_at: "2026-11-20T10:00:00Z" },
  { id: 8, match_id: 2, player_id: 11, source_team_id: 3, added_by: 4, role: "starter", attended: true, goals: 0, assists: 2, added_at: "2026-11-20T10:00:00Z" },
  { id: 9, match_id: 2, player_id: 12, source_team_id: 3, added_by: 4, role: "substitute", attended: true, goals: 0, assists: 0, added_at: "2026-11-20T10:00:00Z" },
];

// Hər oyunçu üçün Oktyabr (id 1-12) və Noyabr (id 13-24) invoysları
// Məbləğ komandanın monthly_fee dəyərinə bərabərdir
export const invoices = [
  // Oktyabr 2026 (son ödəniş: 10 Oktyabr)
  { id: 1, player_id: 1, team_id: 1, period: "2026-10-01", amount: 40.0, due_date: "2026-10-10", status: "paid", created_at: "2026-10-01T06:00:00Z" },
  { id: 2, player_id: 2, team_id: 1, period: "2026-10-01", amount: 40.0, due_date: "2026-10-10", status: "paid", created_at: "2026-10-01T06:00:00Z" },
  { id: 3, player_id: 3, team_id: 1, period: "2026-10-01", amount: 40.0, due_date: "2026-10-10", status: "paid", created_at: "2026-10-01T06:00:00Z" },
  { id: 4, player_id: 4, team_id: 1, period: "2026-10-01", amount: 40.0, due_date: "2026-10-10", status: "paid", created_at: "2026-10-01T06:00:00Z" },
  { id: 5, player_id: 5, team_id: 2, period: "2026-10-01", amount: 50.0, due_date: "2026-10-10", status: "paid", created_at: "2026-10-01T06:00:00Z" },
  { id: 6, player_id: 6, team_id: 2, period: "2026-10-01", amount: 50.0, due_date: "2026-10-10", status: "overdue", created_at: "2026-10-01T06:00:00Z" },
  { id: 7, player_id: 7, team_id: 2, period: "2026-10-01", amount: 50.0, due_date: "2026-10-10", status: "paid", created_at: "2026-10-01T06:00:00Z" },
  { id: 8, player_id: 8, team_id: 2, period: "2026-10-01", amount: 50.0, due_date: "2026-10-10", status: "paid", created_at: "2026-10-01T06:00:00Z" },
  { id: 9, player_id: 9, team_id: 3, period: "2026-10-01", amount: 60.0, due_date: "2026-10-10", status: "paid", created_at: "2026-10-01T06:00:00Z" },
  { id: 10, player_id: 10, team_id: 3, period: "2026-10-01", amount: 60.0, due_date: "2026-10-10", status: "paid", created_at: "2026-10-01T06:00:00Z" },
  { id: 11, player_id: 11, team_id: 3, period: "2026-10-01", amount: 60.0, due_date: "2026-10-10", status: "paid", created_at: "2026-10-01T06:00:00Z" },
  { id: 12, player_id: 12, team_id: 3, period: "2026-10-01", amount: 60.0, due_date: "2026-10-10", status: "paid", created_at: "2026-10-01T06:00:00Z" },
  // Noyabr 2026 (son ödəniş: 10 Noyabr)
  { id: 13, player_id: 1, team_id: 1, period: "2026-11-01", amount: 40.0, due_date: "2026-11-10", status: "paid", created_at: "2026-11-01T06:00:00Z" },
  { id: 14, player_id: 2, team_id: 1, period: "2026-11-01", amount: 40.0, due_date: "2026-11-10", status: "paid", created_at: "2026-11-01T06:00:00Z" },
  { id: 15, player_id: 3, team_id: 1, period: "2026-11-01", amount: 40.0, due_date: "2026-11-10", status: "paid", created_at: "2026-11-01T06:00:00Z" },
  { id: 16, player_id: 4, team_id: 1, period: "2026-11-01", amount: 40.0, due_date: "2026-11-10", status: "overdue", created_at: "2026-11-01T06:00:00Z" },
  { id: 17, player_id: 5, team_id: 2, period: "2026-11-01", amount: 50.0, due_date: "2026-11-10", status: "paid", created_at: "2026-11-01T06:00:00Z" },
  { id: 18, player_id: 6, team_id: 2, period: "2026-11-01", amount: 50.0, due_date: "2026-11-10", status: "overdue", created_at: "2026-11-01T06:00:00Z" },
  { id: 19, player_id: 7, team_id: 2, period: "2026-11-01", amount: 50.0, due_date: "2026-11-10", status: "paid", created_at: "2026-11-01T06:00:00Z" },
  { id: 20, player_id: 8, team_id: 2, period: "2026-11-01", amount: 50.0, due_date: "2026-11-10", status: "overdue", created_at: "2026-11-01T06:00:00Z" },
  { id: 21, player_id: 9, team_id: 3, period: "2026-11-01", amount: 60.0, due_date: "2026-11-10", status: "paid", created_at: "2026-11-01T06:00:00Z" },
  { id: 22, player_id: 10, team_id: 3, period: "2026-11-01", amount: 60.0, due_date: "2026-11-10", status: "paid", created_at: "2026-11-01T06:00:00Z" },
  { id: 23, player_id: 11, team_id: 3, period: "2026-11-01", amount: 60.0, due_date: "2026-11-10", status: "overdue", created_at: "2026-11-01T06:00:00Z" },
  { id: 24, player_id: 12, team_id: 3, period: "2026-11-01", amount: 60.0, due_date: "2026-11-10", status: "paid", created_at: "2026-11-01T06:00:00Z" },
  // Dekabr 2026 (player_id: 5 üçün əlavə invoys)
  { id: 25, player_id: 5, team_id: 2, period: "2026-12-01", amount: 50.0, due_date: "2026-12-10", status: "overdue", created_at: "2026-12-01T06:00:00Z" },
];

// Nağd pul təhvilləri: məşqçi (trainers.id) → klub (confirmed_by = users.id)
export const cash_handovers = [
  { id: 1, trainer_id: 1, confirmed_by: 5, amount: 120.0, handed_at: "2026-10-08T15:00:00Z", note: "Oktyabr aylıqları - U10" },
  { id: 2, trainer_id: 2, confirmed_by: 5, amount: 100.0, handed_at: "2026-10-08T15:30:00Z", note: "Oktyabr aylıqları - U12" },
  { id: 3, trainer_id: 3, confirmed_by: 5, amount: 120.0, handed_at: "2026-10-09T15:00:00Z", note: "Oktyabr aylıqları - U14" },
  { id: 4, trainer_id: 1, confirmed_by: 5, amount: 80.0, handed_at: "2026-11-08T15:00:00Z", note: "Noyabr aylıqları - U10" },
  { id: 5, trainer_id: 2, confirmed_by: 1, amount: 50.0, handed_at: "2026-11-09T15:00:00Z", note: "Noyabr aylıqları - U12" },
  { id: 6, trainer_id: 3, confirmed_by: 1, amount: 60.0, handed_at: "2026-11-09T15:30:00Z", note: "Noyabr aylıqları - U14" },
];

export const payments = [
  // Oktyabr
  { id: 1, player_id: 1, invoice_id: 1, recorded_by: 2, handover_id: 1, method: "cash", status: "confirmed", amount: 40.0, receipt_no: "R-2026-0001", paid_at: "2026-10-05T16:00:00Z" },
  { id: 2, player_id: 2, invoice_id: 2, recorded_by: 2, handover_id: 1, method: "cash", status: "confirmed", amount: 40.0, receipt_no: "R-2026-0002", paid_at: "2026-10-05T16:05:00Z" },
  { id: 3, player_id: 3, invoice_id: 3, recorded_by: 2, handover_id: 1, method: "cash", status: "confirmed", amount: 40.0, receipt_no: "R-2026-0003", paid_at: "2026-10-06T16:00:00Z" },
  { id: 4, player_id: 4, invoice_id: 4, recorded_by: 5, handover_id: null, method: "online", status: "confirmed", amount: 40.0, receipt_no: "R-2026-0004", paid_at: "2026-10-07T20:12:00Z" },
  { id: 5, player_id: 5, invoice_id: 5, recorded_by: 3, handover_id: 2, method: "cash", status: "confirmed", amount: 50.0, receipt_no: "R-2026-0005", paid_at: "2026-10-04T17:30:00Z" },
  { id: 6, player_id: 7, invoice_id: 7, recorded_by: 3, handover_id: 2, method: "cash", status: "confirmed", amount: 50.0, receipt_no: "R-2026-0006", paid_at: "2026-10-04T17:35:00Z" },
  { id: 7, player_id: 8, invoice_id: 8, recorded_by: 5, handover_id: null, method: "bank_transfer", status: "confirmed", amount: 50.0, receipt_no: "R-2026-0007", paid_at: "2026-10-08T11:00:00Z" },
  { id: 8, player_id: 9, invoice_id: 9, recorded_by: 4, handover_id: 3, method: "cash", status: "confirmed", amount: 60.0, receipt_no: "R-2026-0008", paid_at: "2026-10-06T18:40:00Z" },
  { id: 9, player_id: 10, invoice_id: 10, recorded_by: 5, handover_id: null, method: "online", status: "confirmed", amount: 60.0, receipt_no: "R-2026-0009", paid_at: "2026-10-03T21:45:00Z" },
  { id: 10, player_id: 11, invoice_id: 11, recorded_by: 4, handover_id: 3, method: "cash", status: "confirmed", amount: 60.0, receipt_no: "R-2026-0010", paid_at: "2026-10-07T18:40:00Z" },
  { id: 11, player_id: 12, invoice_id: 12, recorded_by: 5, handover_id: null, method: "bank_transfer", status: "confirmed", amount: 60.0, receipt_no: "R-2026-0011", paid_at: "2026-10-09T10:20:00Z" },
  // Noyabr
  { id: 12, player_id: 1, invoice_id: 13, recorded_by: 2, handover_id: 4, method: "cash", status: "confirmed", amount: 40.0, receipt_no: "R-2026-0012", paid_at: "2026-11-04T16:00:00Z" },
  { id: 13, player_id: 2, invoice_id: 14, recorded_by: 5, handover_id: null, method: "online", status: "confirmed", amount: 40.0, receipt_no: "R-2026-0013", paid_at: "2026-11-03T19:50:00Z" },
  { id: 14, player_id: 3, invoice_id: 15, recorded_by: 2, handover_id: 4, method: "cash", status: "confirmed", amount: 40.0, receipt_no: "R-2026-0014", paid_at: "2026-11-05T16:10:00Z" },
  { id: 15, player_id: 5, invoice_id: 17, recorded_by: 3, handover_id: 5, method: "cash", status: "confirmed", amount: 50.0, receipt_no: "R-2026-0015", paid_at: "2026-11-06T17:30:00Z" },
  { id: 16, player_id: 7, invoice_id: 19, recorded_by: 5, handover_id: null, method: "online", status: "confirmed", amount: 50.0, receipt_no: "R-2026-0016", paid_at: "2026-11-02T22:05:00Z" },
  { id: 17, player_id: 9, invoice_id: 21, recorded_by: 4, handover_id: 6, method: "cash", status: "confirmed", amount: 60.0, receipt_no: "R-2026-0017", paid_at: "2026-11-07T18:45:00Z" },
  { id: 18, player_id: 10, invoice_id: 22, recorded_by: 5, handover_id: null, method: "bank_transfer", status: "confirmed", amount: 60.0, receipt_no: "R-2026-0018", paid_at: "2026-11-08T12:00:00Z" },
  { id: 19, player_id: 12, invoice_id: 24, recorded_by: 5, handover_id: null, method: "online", status: "confirmed", amount: 60.0, receipt_no: "R-2026-0019", paid_at: "2026-11-09T21:15:00Z" },
];

// Yalnız method === "online" olan ödənişlər (4, 9, 13, 16, 19)
export const online_transactions = [
  { id: 1, payment_id: 4, gateway: "Kapital Bank", gateway_txn_id: "KB-7731204895", status: "success", raw_response: { code: "00", message: "Approved", card_mask: "4169 **** **** 2210" }, created_at: "2026-10-07T20:12:00Z" },
  { id: 2, payment_id: 9, gateway: "Pasha Bank", gateway_txn_id: "PB-5520981137", status: "success", raw_response: { code: "00", message: "Approved", card_mask: "5239 **** **** 8841" }, created_at: "2026-10-03T21:45:00Z" },
  { id: 3, payment_id: 13, gateway: "Kapital Bank", gateway_txn_id: "KB-7731990246", status: "success", raw_response: { code: "00", message: "Approved", card_mask: "4169 **** **** 5530" }, created_at: "2026-11-03T19:50:00Z" },
  { id: 4, payment_id: 16, gateway: "Pasha Bank", gateway_txn_id: "PB-5521376402", status: "success", raw_response: { code: "00", message: "Approved", card_mask: "5239 **** **** 1097" }, created_at: "2026-11-02T22:05:00Z" },
  { id: 5, payment_id: 19, gateway: "Kapital Bank", gateway_txn_id: "KB-7732411873", status: "success", raw_response: { code: "00", message: "Approved", card_mask: "4169 **** **** 7764" }, created_at: "2026-11-09T21:15:00Z" },
];

export const equipment = [
  { id: 1, name: "Məşq forması", category: "forma", size: "S", color: "Qırmızı", color_hex: "#D62828", stock_quantity: 14 },
  { id: 2, name: "Məşq forması", category: "forma", size: "M", color: "Qırmızı", color_hex: "#D62828", stock_quantity: 22 },
  { id: 3, name: "Məşq forması", category: "forma", size: "L", color: "Ağ", color_hex: "#FFFFFF", stock_quantity: 9 },
  { id: 4, name: "Şort", category: "forma", size: "M", color: "Qara", color_hex: "#1B1F24", stock_quantity: 18 },
  { id: 5, name: "Futbol topu №4", category: "inventar", size: "4", color: "Ağ / Qara", color_hex: "#FFFFFF", stock_quantity: 30 },
  { id: 6, name: "Qoruyucu qalxan", category: "qoruyucu", size: "M", color: "Qırmızı", color_hex: "#D62828", stock_quantity: 12 },
];

export const equipment_assignments = [
  { id: 1, player_id: 1, equipment_id: 1, issued_by: 2, quantity: 1, status: "issued", issued_at: "2025-09-03", returned_at: null },
  { id: 2, player_id: 2, equipment_id: 1, issued_by: 2, quantity: 1, status: "issued", issued_at: "2025-09-03", returned_at: null },
  { id: 3, player_id: 5, equipment_id: 2, issued_by: 3, quantity: 1, status: "issued", issued_at: "2025-09-04", returned_at: null },
  { id: 4, player_id: 7, equipment_id: 2, issued_by: 3, quantity: 1, status: "issued", issued_at: "2025-09-04", returned_at: null },
  { id: 5, player_id: 9, equipment_id: 3, issued_by: 4, quantity: 1, status: "issued", issued_at: "2025-09-05", returned_at: null },
  { id: 6, player_id: 10, equipment_id: 6, issued_by: 4, quantity: 1, status: "returned", issued_at: "2025-09-05", returned_at: "2026-06-20" },
  { id: 7, player_id: 11, equipment_id: 4, issued_by: 4, quantity: 2, status: "issued", issued_at: "2026-02-10", returned_at: null },
  { id: 8, player_id: 4, equipment_id: 1, issued_by: 2, quantity: 1, status: "issued", issued_at: "2026-01-16", returned_at: null },
  { id: 9, player_id: 5, equipment_id: 4, issued_by: 3, quantity: 1, status: "issued", issued_at: "2026-09-10", returned_at: null },
  { id: 10, player_id: 5, equipment_id: 6, issued_by: 3, quantity: 1, status: "issued", issued_at: "2026-10-01", returned_at: null },
];

export const audit_log = [
  { id: 1, user_id: 1, action: "CREATE", entity_type: "team", entity_id: 1, old_value: null, new_value: { name: "U-10 Şahinlər", monthly_fee: 40 }, created_at: "2025-08-30T10:00:00Z" },
  { id: 2, user_id: 1, action: "UPDATE", entity_type: "player", entity_id: 8, old_value: { team_id: 1 }, new_value: { team_id: 2 }, created_at: "2026-09-01T09:30:00Z" },
  { id: 3, user_id: 3, action: "CREATE", entity_type: "payment", entity_id: 5, old_value: null, new_value: { amount: 50, method: "cash", invoice_id: 5 }, created_at: "2026-10-04T17:30:00Z" },
  { id: 4, user_id: 5, action: "UPDATE", entity_type: "cash_handover", entity_id: 1, old_value: { confirmed_by: null }, new_value: { confirmed_by: 5 }, created_at: "2026-10-08T15:05:00Z" },
  { id: 5, user_id: 2, action: "UPDATE", entity_type: "training", entity_id: 4, old_value: { status: "scheduled" }, new_value: { status: "cancelled" }, created_at: "2026-11-23T20:00:00Z" },
  { id: 6, user_id: 1, action: "UPDATE", entity_type: "user", entity_id: 3, old_value: { is_active: true }, new_value: { is_active: true, token_revoked: true }, created_at: "2026-11-20T18:10:00Z" },
];

// Hamısını bir obyektdə toplamaq üçün
export const db = {
  users, refresh_tokens, audit_log, trainers, players, teams,
  cash_handovers, player_team_history, trainings, matches, match_squad,
  training_attendance, invoices, payments, equipment_assignments,
  online_transactions, equipment,
};

// ---- Faydalı köməkçi funksiyalar (React-da join üçün) ----
export const getTeamPlayers = (teamId) => players.filter((p) => p.team_id === teamId);
export const getTrainerName = (trainerId) => trainers.find((t) => t.id === trainerId)?.full_name;
export const getPlayerInvoices = (playerId) => invoices.filter((i) => i.player_id === playerId);
export const getTrainingAttendance = (trainingId) =>
  training_attendance
    .filter((a) => a.training_id === trainingId)
    .map((a) => ({ ...a, player: players.find((p) => p.id === a.player_id) }));

export default db;
