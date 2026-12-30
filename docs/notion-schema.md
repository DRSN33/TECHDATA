# Model baz Notion — TECHDATA

| Baza | Właściwości minimalne | Relacje |
|---|---|---|
| TECHDATA VEHICLES | Name/title, Make, Model, Generation, Engine Code, Fuel, Displacement, Power, Year From, Year To | Procedures, Documents |
| TECHDATA PROCEDURES | Name/title, ID, Category, Steps, Tools, OEM Time, Risk, Verification Status, Source | Vehicles, Source, Documents |
| TECHDATA SOURCES | Name/title, Type, URL, License, Status, May Display, May Copy, May Redistribute, Rights Reviewed At | Procedures, Documents |
| TECHDATA DOCUMENTS | Name/title, Type, Number, Version, URL, Access Status | Vehicles, Procedures, Source |

## Reguły
- `pending-review` i `blocked` nie mogą zasilać AI ani widoku załączników.
- `OEM-link-only` oznacza wyłącznie odnośnik do legalnego portalu; bez kopiowania treści.
- Norma OEM, moment dokręcania i specyfikacja wymagają konkretnego źródła oraz zgodności wariantu silnika.
- Brak zweryfikowanej wartości: „do weryfikacji w dokumentacji serwisowej”.
- ID baz są zmiennymi środowiskowymi; nie zakładać ich bez weryfikacji workspace.
