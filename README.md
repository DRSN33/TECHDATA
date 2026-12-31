# TECHDATA — WarsztatTech

Osobna aplikacja PWA dla warsztatu: katalog pojazdów, procedury napraw, źródła i dokumenty techniczne.

## Architektura
- Next.js App Router + TypeScript.
- Notion API jako jedyne źródło prawdy dla własnych rekordów TECHDATA.
- Cztery dedykowane data sources: Vehicles, Procedures, Sources, Documents.
- Odczyt aplikacji przez serwerowy endpoint `GET /api/techdata?resource=vehicles|procedures|sources|documents`.
- Adapter TecDoc znajduje się w `src/lib/tecdoc/client.ts`; jest serwerowym klientem bez wystawiania kluczy do przeglądarki.
- Brak równoległej bazy SQL.

## Konfiguracja
Skopiuj `.env.example` do `.env.local`. Uzupełnij `NOTION_API_KEY`; token musi mieć dostęp do wszystkich czterech baz. Identyfikatory data sources są już wpisane.

Integracja TecDoc pozostaje opcjonalna. Po uzyskaniu aktywnego, licencjonowanego dostępu uzupełnij `TECDOC_API_BASE_URL`, `TECDOC_API_ID` i `TECDOC_API_KEY`. Adres `api.example.com` z dokumentacji jest placeholderem i nie może być użyty jako produkcyjny endpoint. Nie wpisuj danych logowania do repozytorium.

## Uruchomienie
1. `npm install`
2. Uzupełnij `NOTION_API_KEY`.
3. `npm run dev`.

## Bezpieczeństwo i prawa do danych
- Dostęp do wdrożeń Vercel jest chroniony przez Vercel Authentication (SSO Protection).
- Sekrety Notion i TecDoc pozostają po stronie serwera.
- Odpowiedzi API TECHDATA są oznaczone `Cache-Control: private, no-store`.
- Nie udostępniaj danych TECHDATA przez inne hosty, proxy ani publiczne kopie API.
- Nie importuj dokumentów VIDA/OEM ani danych katalogowych bez potwierdzonych praw.
- `pending-review` i `blocked` nie mogą zasilać odpowiedzi AI ani wyświetlania załączników.
- `OEM-link-only` oznacza wyłącznie link do oficjalnego źródła.
- Brak potwierdzonej normy, momentu lub specyfikacji oznacza „do weryfikacji w dokumentacji serwisowej”.
- Dane klientów i zleceń pozostają w kanonicznych bazach BIURO; TECHDATA nie tworzy ich kopii.

## Adapter TecDoc — zakres i ograniczenia
- Klient wykonuje wyłącznie żądania GET, z limitem czasu 12 s i walidacją odpowiedzi przez Zod.
- Obsługiwane przepływy: marki, dane marki, lata, modele, warianty pojazdów, skróty, grupy, lista części i szczegóły części.
- Kody API 402 i 423 są mapowane na czytelne błędy.
- Struktura grup nie jest rekonstruowana tylko z `parentGroupId`: przykłady dokumentacji zwracają null, mimo że `hasChilds` bywa true.
- Kompatybilność części wymaga weryfikacji na podstawie pełnego wariantu pojazdu i danych dostawcy. Samo OE/EAN nie jest dowodem dopasowania.
- Brak automatycznego zapisu kopii katalogu TecDoc do Notion. Retencja i wyświetlanie danych wymagają potwierdzenia licencji.

## Status
- Notion: schematy czterech baz i pierwsze autorskie procedury utworzone.
- Integracja Notion: branch `feature/notion-integration`, PR #2 otwarty.
- Adapter TecDoc: warstwa kliencka dodana na branchu integracyjnym; wymaga testu kompilacji i aktywnych danych dostępowych.
- Produkcja: nie zmieniana przez te prace.
