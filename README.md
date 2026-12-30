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

## Bezpieczeństwo
- Dostęp do wdrożeń Vercel jest chroniony przez Vercel Authentication (SSO Protection) dla wszystkich domen i środowisk projektu.
- Ochrona SSO jest kontrolą dostępu na poziomie wdrożenia; nie udostępniaj danych TECHDATA przez inne hosty, proxy ani publiczne kopie API.
- Aplikacja nie wysyła tokenu Notion do przeglądarki. Sekret pozostaje po stronie serwera.
- Odpowiedzi API są oznaczone `Cache-Control: private, no-store`.
- Nagłówki bezpieczeństwa ograniczają osadzanie aplikacji w ramkach, sniffing MIME i zbędne uprawnienia przeglądarki.
- `pending-review` i `blocked` nie mogą zasilać odpowiedzi AI ani wyświetlania załączników.
- `OEM-link-only` oznacza wyłącznie link do oficjalnego źródła.
- Nie importuj dokumentów VIDA/OEM bez potwierdzonych praw.
- Brak potwierdzonej normy, momentu lub specyfikacji oznacza „do weryfikacji w dokumentacji serwisowej”.
- Dane klientów i zleceń pozostają w kanonicznych bazach BIURO; TECHDATA nie tworzy ich kopii.

## Status integracji
- Schematy Notion i relacje: utworzone.
- Identyfikatory data sources w Vercel: skonfigurowane.
- API i UI read-only: działają na branchu integracyjnym.
- Token `NOTION_API_KEY`: skonfigurowany jako sekret Vercel.
- Pierwsze rekordy techniczne: jeszcze nie dodane.
- Produkcja: niepublikowana.
