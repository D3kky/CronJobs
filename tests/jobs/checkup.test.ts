import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEV_RECEPIENT, HOST_URI } from "../../src/constants/env-names";
import { checkupAndMailOnFail } from "../../src/jobs/checkup";
import { sendMail } from "../../src/mail/mail-service";

vi.mock("../../src/mail/mail-service", () => ({
  sendMail: vi.fn()
}));

describe("checkupAndMailOnFail", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv(HOST_URI, "https://example.com/health");
    vi.stubEnv(DEV_RECEPIENT, "developer@gmail.com")
  })

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("should throw if host uri is missing", async () => {
    vi.stubEnv(HOST_URI, "");
    await expect(checkupAndMailOnFail())
      .rejects.toThrow()
    expect(sendMail).not.toHaveBeenCalled();
    expect(fetch).not.toHaveBeenCalled();
  })

  it("should do nothing if res is sucess", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 200
    });

    await expect(checkupAndMailOnFail()).resolves.toBeUndefined()
    expect(fetch).toHaveBeenCalled();
    expect(sendMail).not.toHaveBeenCalled();
  })

  it("should send an email if res is fauliure", async() => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 500
    });

    await expect(checkupAndMailOnFail()).resolves.toBeUndefined();
    expect(fetch).toHaveBeenCalled();
    expect(sendMail).toHaveBeenCalledWith(
      expect.any(Array),
      expect.any(String),
      expect.stringContaining("500")
    );
  })
})