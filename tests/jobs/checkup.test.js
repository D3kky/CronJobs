"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const env_names_1 = require("../../src/constants/env-names");
const checkup_1 = require("../../src/jobs/checkup");
const mail_service_1 = require("../../src/mail/mail-service");
vitest_1.vi.mock("../../src/mail/mail-service", () => ({
    sendMail: vitest_1.vi.fn()
}));
(0, vitest_1.describe)("checkupAndMailOnFail", () => {
    const fetchMock = vitest_1.vi.fn();
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.stubGlobal("fetch", fetchMock);
        vitest_1.vi.stubEnv(env_names_1.HOST_URI, "https://example.com/health");
        vitest_1.vi.stubEnv(env_names_1.DEV_RECEPIENT, "developer@gmail.com");
    });
    (0, vitest_1.afterEach)(() => {
        vitest_1.vi.unstubAllEnvs();
        vitest_1.vi.unstubAllGlobals();
    });
    (0, vitest_1.it)("should throw if host uri is missing", () => __awaiter(void 0, void 0, void 0, function* () {
        vitest_1.vi.stubEnv(env_names_1.HOST_URI, "");
        yield (0, vitest_1.expect)((0, checkup_1.checkupAndMailOnFail)())
            .rejects.toThrow();
        (0, vitest_1.expect)(mail_service_1.sendMail).not.toHaveBeenCalled();
        (0, vitest_1.expect)(fetch).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should do nothing if res is sucess", () => __awaiter(void 0, void 0, void 0, function* () {
        fetchMock.mockResolvedValue({
            ok: true,
            status: 200
        });
        yield (0, vitest_1.expect)((0, checkup_1.checkupAndMailOnFail)()).resolves.toBeUndefined();
        (0, vitest_1.expect)(fetch).toHaveBeenCalled();
        (0, vitest_1.expect)(mail_service_1.sendMail).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should send an email if res is fauliure", () => __awaiter(void 0, void 0, void 0, function* () {
        fetchMock.mockResolvedValue({
            ok: false,
            status: 500
        });
        yield (0, vitest_1.expect)((0, checkup_1.checkupAndMailOnFail)()).resolves.toBeUndefined();
        (0, vitest_1.expect)(fetch).toHaveBeenCalled();
        (0, vitest_1.expect)(mail_service_1.sendMail).toHaveBeenCalledWith(vitest_1.expect.any(Array), vitest_1.expect.any(String), vitest_1.expect.stringContaining("500"));
    }));
});
