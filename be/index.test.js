const request = require("supertest");
const app = require("./index");

describe("Transactions API", () => {
  it("should save transaction data in the array", async () => {
    const newTransaction = { amount: 100, description: "Test transaction" };

    const postResponse = await request(app)
      .post("/transactions")
      .send(newTransaction)
      .expect(201);

    expect(postResponse.body).toMatchObject({
      id: 1,
      amount: 100,
      description: "Test transaction",
    });

    const getResponse = await request(app).get("/transactions").expect(200);

    expect(getResponse.body).toContainEqual(postResponse.body);
  });
});
