
import { describe, it, expect, vi, afterEach } from "vitest";
import { request } from "../utils";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("API Request Testing", () => {
  it("should return data when API request succeeds", async () => {
    const mockData = {
      users: [{ id: 1, firstName: "John" }],
    };

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue(mockData),
      })
    );

    const result = await request("/users");

    expect(result).toEqual(mockData);
    expect(fetch).toHaveBeenCalledWith("/users", undefined);
  });

  it("should throw error when API request fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      })
    );

    await expect(request("/users")).rejects.toMatchObject({
      status: 500,
    });
  });
});
