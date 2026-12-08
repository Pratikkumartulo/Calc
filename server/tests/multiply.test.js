const request = require("supertest")
const app = require("../app")

test("GET /multiply returns result", async () => {
    const res = await request(app).get("/multiply").query({a:2,b:3});
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(6);

})

test("GET /multiply without b returns 400", async () => {
  const res = await request(app).get("/multiply?a=2");
  expect(res.statusCode).toBe(400);
});