# TECHDATA — WarsztatTech

Osobna aplikacja PWA dla warsztatu: katalog pojazdów, procedury napraw, źródła i dokumenty.
Szkielet nie zawiera danych OEM ani nieautoryzowanych materiałów VIDA.

## Założenia
- Next.js App Router + TypeScript.
- Notion API jako źródło prawdy dla własnych rekordów TECHDATA.
- Bez równoległej bazy SQL.
- Każda treść techniczna musi mieć jawne źródło i status prawny.
- Brak zweryfikowanych danych: „do weryfikacji w dokumentacji serwisowej”.
- Brak wdrożenia produkcyjnego przed audytem praw, konfiguracją i testami.

## Start
1. `npm install`
2. Skopiuj `.env.example` do `.env.local`.
3. Uzupełnij sekret Notion i identyfikatory baz po ich utworzeniu.
4. `npm run dev`

## Status
- UI startowe i model domenowy: przygotowane.
- Konfiguracja klienta Notion: przygotowana, wymaga sekretu i ID baz.
- Dane OEM: celowo niezaładowane.
- Testy/build: do wykonania po instalacji zależności.

## Następne kroki
1. Skonfigurować Notion i sprawdzić odczyt.
2. Dodać procedury autorskie lub legalnie licencjonowane.
3. Dodać testy źródeł i zgodności silnika.
4. Dopiero potem uruchomić Vercel Preview.
