import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { appConfig } from "../../src/app.config";
import { createStarterApplication } from "../../src/app";

test("GET /health returns starter metadata", async () => {
  const { expressApp, application } = await createStarterApplication();

  try {
    const response = await request(expressApp).get("/health");

    assert.equal(response.status, 200);
    assert.equal(response.body.status, "ok");
    assert.equal(response.body.framework, "xTaskJS");
    assert.equal(response.body.adapter, "express");
    assert.ok(Number.isFinite(Date.parse(response.body.timestamp)));
  } finally {
    await application.close();
  }
});

test("GET / renders the configured home view", async () => {
  const { expressApp, application } = await createStarterApplication();

  try {
    const response = await request(expressApp).get("/");

    assert.equal(response.status, 200);
    assert.ok(response.text.includes(appConfig.name));
    assert.ok(response.text.includes(appConfig.description));
    assert.match(response.text, /href="\/assets\/app\.css"/);
    assert.match(response.text, /src="\/assets\/app\.js"/);
    assert.match(response.text, /github\.com\/xtaskjs\/xtask/);
  } finally {
    await application.close();
  }
});

test("starter assets are served under the explicit /assets mount", async () => {
  const { expressApp, application } = await createStarterApplication();

  try {
    await request(expressApp).get("/assets/app.css").expect(200).expect("Content-Type", /text\/css/);
    await request(expressApp).get("/assets/app.js").expect(200).expect("Content-Type", /javascript/);
    await request(expressApp).get("/assets/missing.css").expect(404);
    await request(expressApp).get("/app.css").expect(404);
  } finally {
    await application.close();
  }
});
