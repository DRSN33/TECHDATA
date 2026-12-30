# TECHDATA — WarsztatTech

Osobna aplikacja PWA dla warsztatu: katalog pojazdów, procedury napraw, źródła i dokumenty techniczne.

## Architektura
- Next.js App Router + TypeScript.
- Notion API (`@notionhq/client` v5) jako źródło prawdy dla rekordów TECHDATA.
- Cztery dedykowane data sources: Vehicles, Procedures, Sources, Documents.
- Odczyt aplikacji przez serwerowy endpoint `GET /api/techdata?resource=vehicles|procedures|sources|documents`.
- Brak równoległej bazy SQL.

## Konfiguracja
Skopiuj `.env.example` do `.env.local` i uzupełnij `NOTION_API_KEY`. Identyfikatory data sources są już wpisane. Token musi być tokenem integracji Notion udostępnionej do wszystkich czterech baz. Nie umieszczaj tokenu w kodzie klienta ani repozytorium.

## Uruchomienie
1. `npm install`
2. Uzupełnij `NOTION_API_KEY`.
3. `npm run dev`

## Bezpieczeństwo danych
- `pending-review` i `blocked` nie mogą zasilać odpowiedzi AI ani wyświetlania załączników.
- `OEM-link-only` oznacza wyłącznie link do oficjalnego źródła.
- Nie importuj dokumentów VIDA/OEM bez potwierdzonych praw.
- Brak potwierdzonej normy, momentu lub specyfikacji oznacza „do weryfikacji w dokumentacji serwisowej”.
- Dane klientów i zleceń pozostają w kanonicznych bazach BIURO; TECHDATA nie tworzy ich kopii.

## Status integracji
- Schematy Notion i relacje: utworzone.
- Identyfikatory data sources w Vercel: skonfigurowane.
- API i UI read-only: przygotowane na branchu `feature/notion-integration`.
- Token `NOTION_API_KEY`: wymagany do rzeczywistego odczytu.
- Testy E2E i deployment: oczekują na sekret i build Preview.
