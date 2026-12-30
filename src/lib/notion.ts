import { Client } from "@notionhq/client";
let client:Client|undefined;
export function getNotionClient():Client{const auth=process.env.NOTION_API_KEY;if(!auth)throw new Error("Brak NOTION_API_KEY — integracja Notion nie jest skonfigurowana.");client??=new Client({auth});return client;}
export function getDatabaseId(name:"VEHICLES"|"PROCEDURES"|"SOURCES"|"DOCUMENTS"):string{const value=process.env[`NOTION_${name}_DATABASE_ID`];if(!value)throw new Error(`Brak konfiguracji bazy Notion: ${name}.`);return value;}
