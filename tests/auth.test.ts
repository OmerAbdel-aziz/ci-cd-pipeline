import { describe, expect, test } from "vitest";
import {getAPIKey} from "../src/api/auth";

describe("getAPIKey", () => {
  test("returns null if no authorization header is present", () => {
    const headers = {};
    expect(getAPIKey(headers)).toBeNull();
  });

  test("returns null if the authorization header is not in the correct format", () => {
    const headers = { authorization: "Bearer some-token" };
    expect(getAPIKey(headers)).toBeNull();
  });

})

