import test from "node:test";
import assert from "node:assert/strict";
import { validateItem } from "../backend/validators/itemValidator.js";

const validItem = {
    name: "Black Wallet",
    category: "Personal Items",
    description: "A black leather wallet",
    color: "Black",
    location: "College Library",
    status: "Lost",
    date: "2026-12-10",
};

// 1
test("Valid Lost item", () => {
    assert.equal(validateItem(validItem).valid, true);
});

// 2
test("Valid Found item", () => {
    assert.equal(
        validateItem({ ...validItem, status: "Found" }).valid,
        true
    );
});

// 3
test("Reject null request", () => {
    assert.equal(validateItem(null).valid, false);
});

// 4
test("Reject array request", () => {
    assert.equal(validateItem([]).valid, false);
});

// 5
test("Reject empty item name", () => {
    assert.equal(validateItem({ ...validItem, name: "" }).valid, false);
});

// 6
test("Reject invalid category", () => {
    assert.equal(validateItem({ ...validItem, category: "Food" }).valid, false);
});

// 7
test("Reject missing location", () => {
    assert.equal(validateItem({ ...validItem, location: "" }).valid, false);
});

// 8
test("Reject invalid status", () => {
    assert.equal(validateItem({ ...validItem, status: "Missing" }).valid, false);
});

// 9
test("Reject item name longer than 100 characters", () => {
    assert.equal(validateItem({ ...validItem, name: "A".repeat(101) }).valid, false);
});

// 10
test("Reject description longer than 1000 characters", () => {
    assert.equal(validateItem({ ...validItem, description: "A".repeat(1001) }).valid, false);
});

// 11
test("Reject color longer than 50 characters", () => {
    assert.equal(validateItem({ ...validItem, color: "A".repeat(51) }).valid, false);
});

// 12
test("Reject invalid date", () => {
    assert.equal(validateItem({ ...validItem, date: "invalid-date" }).valid, false);
});

// 13
test("Accept empty optional fields", () => {
    assert.equal(
        validateItem({ ...validItem, description: "", color: "", date: "" }).valid,
        true
    );
});

// 14
test("Accept missing optional fields", () => {
    const item = { ...validItem };
    delete item.description;
    delete item.color;
    delete item.date;

    assert.equal(validateItem(item).valid, true);
});

// 15
test("Reject whitespace-only item name", () => {
    assert.equal(validateItem({ ...validItem, name: "   " }).valid, false);
});