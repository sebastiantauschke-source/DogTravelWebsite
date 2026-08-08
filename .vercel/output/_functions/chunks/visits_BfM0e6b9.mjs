import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region src/lib/visits.ts
var __dirname = dirname(fileURLToPath(import.meta.url));
var dataDir = resolve(__dirname, "..", "..", ".data");
var visitsFilePath = resolve(dataDir, "visits.json");
function readVisits() {
	if (!existsSync(visitsFilePath)) return {};
	try {
		return JSON.parse(readFileSync(visitsFilePath, "utf-8"));
	} catch {
		return {};
	}
}
function writeVisits(data) {
	if (!existsSync(dataDir)) mkdirSync(dataDir, { recursive: true });
	writeFileSync(visitsFilePath, JSON.stringify(data, null, 2), "utf-8");
}
/** Heutiges Datum im Format YYYY-MM-DD (lokale Zeitzone des Servers). */
function todayKey() {
	return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
/** Erhöht den Besucherzähler für den heutigen Tag um 1. */
function incrementTodayVisit() {
	const visits = readVisits();
	const key = todayKey();
	visits[key] = (visits[key] ?? 0) + 1;
	writeVisits(visits);
}
/** Liefert alle Tageszähler absteigend nach Datum sortiert + Gesamtsumme. */
function getVisitStats() {
	const visits = readVisits();
	const byDate = Object.entries(visits).map(([date, count]) => ({
		date,
		count
	})).sort((a, b) => b.date.localeCompare(a.date));
	return {
		total: byDate.reduce((sum, entry) => sum + entry.count, 0),
		byDate
	};
}
//#endregion
export { incrementTodayVisit as n, getVisitStats as t };
