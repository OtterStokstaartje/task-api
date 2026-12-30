"use strict";

const test = require("node:test");
const assert = require("node:assert");
const app = require("./main.js");

let server, baseUrl, cookie;

const request = (method, path, body) =>
  fetch(baseUrl + path, {
    method,
    headers: { "Content-Type": "application/json", ...(cookie && { Cookie: cookie }) },
    body: body && JSON.stringify(body),
  });

test.before(async () => {
  await new Promise((resolve) => (server = app.listen(0, resolve)));
  baseUrl = `http://localhost:${server.address().port}`;
});
test.after(() => server.close());

test("tasks need a login", async () => {
  assert.strictEqual((await request("GET", "/tasks")).status, 403);
});

test("login with wrong password is rejected", async () => {
  const res = await request("POST", "/login", { email: "test@example.com", password: "wrong" });
  assert.strictEqual(res.status, 401);
});

test("login without email is rejected", async () => {
  assert.strictEqual((await request("POST", "/login", { password: "m295" })).status, 401);
});

test("login with correct password works", async () => {
  const res = await request("POST", "/login", { email: "test@example.com", password: "m295" });
  assert.strictEqual(res.status, 200);
  cookie = res.headers.get("set-cookie").split(";")[0];
  assert.strictEqual((await request("GET", "/tasks")).status, 200);
});

test("delete removes exactly the given task", async () => {
  assert.strictEqual((await request("DELETE", "/tasks/2")).status, 204);
  const ids = (await (await request("GET", "/tasks")).json()).map((task) => task.id);
  assert.deepStrictEqual(ids, [1, 3]);
});

test("delete of an unknown task returns 404", async () => {
  assert.strictEqual((await request("DELETE", "/tasks/999")).status, 404);
});

test("new task gets an unused id", async () => {
  const res = await request("POST", "/tasks", { title: "Shopping", description: "Buy milk", due: "2023-07-01" });
  assert.strictEqual(res.status, 201);
  assert.strictEqual((await res.json()).id, 4);
});

test("task without title is rejected", async () => {
  assert.strictEqual((await request("POST", "/tasks", { description: "x", due: "2023-07-01" })).status, 406);
});

test("update changes a task but not its id", async () => {
  const task = await (await request("PUT", "/tasks/1", { done: true, id: 77 })).json();
  assert.strictEqual(task.done, true);
  assert.strictEqual(task.id, 1);
});

test("after logout the tasks are locked again", async () => {
  assert.strictEqual((await request("DELETE", "/logout")).status, 204);
  assert.strictEqual((await request("GET", "/tasks")).status, 403);
});
