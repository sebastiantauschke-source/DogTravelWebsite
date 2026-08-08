import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
//#region src/lib/auth.ts
var SESSION_COOKIE_NAME = "admin_session";
var SESSION_MAX_AGE_SECONDS = 604800;
function getRequiredEnv(name) {
	const value = Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://www.urlaub-mit-hund-blog.example",
		"SSR": true
	}, {
		ADMIN_PASSWORD_HASH: "bb1f0149bd3e2a6a7500d3fb00e74fcffd6ab4115186246f7ad7b996c1cd8fa848330ba109c56bae0ca21e812da295a6143d71464bdb6163f938cfd3e63d713c",
		ADMIN_PASSWORD_SALT: "c0a1e0844229dabd1ea624c306ca8d42",
		ADMIN_USERNAME: "xinrenftw",
		SESSION_SECRET: "04ac4e56a851a823f2dfcce15441ae556d9682d0485919fe037828b8905e2331",
		TEMP: "C:\\Users\\sebas\\AppData\\Local\\Temp",
		USERNAME: "sebas"
	})[name];
	if (!value) throw new Error(`Umgebungsvariable "${name}" fehlt. Bitte "node scripts/create-admin-credentials.mjs <benutzer> <passwort>" ausführen und die Ausgabe in die .env-Datei übernehmen.`);
	return value;
}
function verifyPassword(password, saltHex, expectedHashHex) {
	const actualHash = scryptSync(password, saltHex, 64);
	const expectedHash = Buffer.from(expectedHashHex, "hex");
	if (actualHash.length !== expectedHash.length) return false;
	return timingSafeEqual(actualHash, expectedHash);
}
function verifyAdminCredentials(username, password) {
	const expectedUsername = getRequiredEnv("ADMIN_USERNAME");
	const salt = getRequiredEnv("ADMIN_PASSWORD_SALT");
	const hash = getRequiredEnv("ADMIN_PASSWORD_HASH");
	const usernameMatches = username.length === expectedUsername.length && timingSafeEqual(Buffer.from(username), Buffer.from(expectedUsername));
	const passwordMatches = verifyPassword(password, salt, hash);
	return usernameMatches && passwordMatches;
}
function createSessionToken() {
	const secret = getRequiredEnv("SESSION_SECRET");
	const expiresAt = Date.now() + SESSION_MAX_AGE_SECONDS * 1e3;
	const payload = Buffer.from(JSON.stringify({
		role: "admin",
		exp: expiresAt
	})).toString("base64url");
	return `${payload}.${createHmac("sha256", secret).update(payload).digest("base64url")}`;
}
function verifySessionToken(token) {
	if (!token) return false;
	const secret = getRequiredEnv("SESSION_SECRET");
	const [payload, signature] = token.split(".");
	if (!payload || !signature) return false;
	const expectedSignature = createHmac("sha256", secret).update(payload).digest("base64url");
	const sigBuffer = Buffer.from(signature);
	const expectedBuffer = Buffer.from(expectedSignature);
	if (sigBuffer.length !== expectedBuffer.length || !timingSafeEqual(sigBuffer, expectedBuffer)) return false;
	try {
		const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8"));
		return typeof exp === "number" && Date.now() < exp;
	} catch {
		return false;
	}
}
var SESSION_COOKIE_MAX_AGE = SESSION_MAX_AGE_SECONDS;
var LOGIN_ATTEMPT_LIMIT = 5;
var LOGIN_ATTEMPT_WINDOW_MS = 9e5;
var loginAttempts = /* @__PURE__ */ new Map();
function isRateLimited(ip) {
	const entry = loginAttempts.get(ip);
	if (!entry) return false;
	if (Date.now() - entry.windowStart > LOGIN_ATTEMPT_WINDOW_MS) {
		loginAttempts.delete(ip);
		return false;
	}
	return entry.count >= LOGIN_ATTEMPT_LIMIT;
}
function registerFailedLoginAttempt(ip) {
	const entry = loginAttempts.get(ip);
	if (!entry || Date.now() - entry.windowStart > LOGIN_ATTEMPT_WINDOW_MS) loginAttempts.set(ip, {
		count: 1,
		windowStart: Date.now()
	});
	else entry.count += 1;
}
function clearLoginAttempts(ip) {
	loginAttempts.delete(ip);
}
//#endregion
export { isRateLimited as a, verifySessionToken as c, createSessionToken as i, SESSION_COOKIE_NAME as n, registerFailedLoginAttempt as o, clearLoginAttempts as r, verifyAdminCredentials as s, SESSION_COOKIE_MAX_AGE as t };
