# Схема даних — ПР 4 (`тема-02`, D&D Campaign Manager)

## Таблиці
- profiles (id, display_name)
- campaigns (id, owner_id, title, description, is_public, invite_code)
- campaign_members (id, campaign_id, profile_id, role)
- characters (id, campaign_id, profile_id, name, race, class, level, stats, notes, portrait_path)
- sessions (id, campaign_id, session_number, title, session_date, chronicle, map_path)

## Зв'язки
- campaigns <-> profiles (M:N): таблиця campaign_members (campaign_id, profile_id, role)
- profiles -> campaigns (1:N): campaigns.owner_id -> profiles.id
- campaigns -> characters (1:N): characters.campaign_id -> campaigns.id
- profiles -> characters (1:N): characters.profile_id -> profiles.id
- campaigns -> sessions (1:N): sessions.campaign_id -> campaigns.id

## Відповідність поле -> екран
- campaigns.title: /campaigns, /catalog, /campaigns/[id] (лишити)
- campaigns.description: /campaigns, /catalog, /campaigns/[id] (лишити)
- campaigns.is_public: /campaigns, /catalog, /campaigns/[id] (лишити)
- campaigns.invite_code: /campaigns, /campaigns/[id] (лишити)
- campaign_members.role: /campaigns, /campaigns/[id] (лишити)
- characters.name, race, class, level: /campaigns/[id], /campaigns/[id]/characters/[charId] (лишити)
- characters.stats, notes: /campaigns/[id]/characters/[charId] (лишити)
- characters.portrait_path: /campaigns/[id], /campaigns/[id]/characters/[charId] (лишити)
- sessions.session_number, title, session_date: /campaigns/[id], /campaigns/[id]/sessions/[sessionId] (лишити)
- sessions.chronicle, map_path: /campaigns/[id]/sessions/[sessionId] (лишити)

### Видалені поля
- characters.updated_at — вилучено як надлишкову часову позначку
- reports (id, campaign_id, reporter_id, reason) — вилучено для дотримання ліміту 3–5 таблиць у ПР 4
