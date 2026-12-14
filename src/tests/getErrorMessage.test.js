
import { describe, it, expect } from "vitest";
import getErrorMessage from "../utils/getErrorMessage";

describe("getErrorMessage Utility", () => {
  it("should return timeout error message", () => {
    const result = getErrorMessage({ code: "ECONNABORTED" });

    expect(result).toBe(
      "The request took too long. Check your connection and try again."
    );
  });

  it("should return network error message", () => {
    const result = getErrorMessage({});

    expect(result).toBe(
      "Network error. Please check your internet connection."
    );
  });

  it("should handle 401 error", () => {
    expect(
      getErrorMessage({ response: { status: 401 } })
    ).toBe("Your session has expired. Please log in again.");
  });

  it("should handle 403 error", () => {
    expect(
      getErrorMessage({ response: { status: 403 } })
    ).toBe("You don't have permission to view this.");
  });

  it("should handle 404 error", () => {
    expect(
      getErrorMessage({ response: { status: 404 } })
    ).toBe("The requested data was not found.");
  });

  it("should handle 500 server error", () => {
    expect(
      getErrorMessage({ response: { status: 500 } })
    ).toBe("Something went wrong on our server. Please try again.");
  });

  it("should handle other errors", () => {
    expect(
      getErrorMessage({ response: { status: 400 } })
    ).toBe("Something went wrong. Please try again.");
  });
});
