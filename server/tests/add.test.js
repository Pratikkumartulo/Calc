const request = require("supertest");
const app = require("../app")

test("GET /add return result",async () => {
    const res = await request(app).get("/add").query({ a: 2, b: 3 });
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(5);
})

test("GET /add without b returns 400", async () => {
  const res = await request(app).get("/add?a=2");
  expect(res.statusCode).toBe(400);
});