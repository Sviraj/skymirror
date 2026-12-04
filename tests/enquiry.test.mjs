import assert from "node:assert/strict";
import test from "node:test";
import { enquirySchema, todayISO } from "../src/lib/enquiry.ts";
import { villaMapUrl, whatsappNumber } from "../src/lib/site.ts";

const valid = {
  name: "Alex Guest",
  email: "alex@example.com",
  checkIn: "2099-12-10",
  checkOut: "2099-12-13",
  guests: 2,
  message: "Travelling with a pet.",
  website: "",
};

test("accepts a future stay enquiry", () => {
  assert.equal(enquirySchema.safeParse(valid).success, true);
});

test("rejects same-day and reversed stays", () => {
  for (const checkOut of [valid.checkIn, "2099-12-09"]) {
    assert.equal(
      enquirySchema.safeParse({ ...valid, checkOut }).success,
      false,
    );
  }
});

test("rejects past and invalid calendar dates", () => {
  for (const checkIn of ["2000-01-01", "2099-02-30", "not-a-date"]) {
    assert.equal(enquirySchema.safeParse({ ...valid, checkIn }).success, false);
  }
});

test("rejects invalid emails and guest counts", () => {
  assert.equal(
    enquirySchema.safeParse({ ...valid, email: "invalid" }).success,
    false,
  );
  for (const guests of [0, -1, 1.5, 26]) {
    assert.equal(enquirySchema.safeParse({ ...valid, guests }).success, false);
  }
  assert.equal(enquirySchema.safeParse({ ...valid, guests: 25 }).success, true);
});

test("normalises WhatsApp numbers and rejects invalid ones", () => {
  assert.equal(whatsappNumber("+94 77 123 4567"), "94771234567");
  assert.equal(whatsappNumber("123"), null);
  assert.equal(whatsappNumber(undefined), null);
});

test("accepts only https Google Maps links", () => {
  assert.ok(villaMapUrl("https://maps.app.goo.gl/abc123"));
  assert.ok(villaMapUrl("https://www.google.com/maps/place/x"));
  assert.equal(villaMapUrl("javascript:alert(1)"), null);
  assert.equal(villaMapUrl("http://maps.app.goo.gl/abc"), null);
  assert.equal(villaMapUrl("https://evil-google.com/maps"), null);
});

test("rejects spam trap and oversized messages", () => {
  assert.equal(
    enquirySchema.safeParse({ ...valid, website: "spam" }).success,
    false,
  );
  assert.equal(
    enquirySchema.safeParse({ ...valid, message: "x".repeat(2001) }).success,
    false,
  );
});

test("returns a Sri Lanka calendar date in ISO format", () => {
  assert.match(todayISO(), /^\d{4}-\d{2}-\d{2}$/);
});
