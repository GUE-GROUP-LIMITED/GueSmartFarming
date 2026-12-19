import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { createApp } from "../src/server.js";
import { hashPassword, verifyPassword } from "../src/routes/auth.js";
import { parseCookies } from "../src/middleware/cookie.js";

process.env.NODE_ENV = "test";

const adminUser = {
  id: "user-admin",
  fullName: "Gue Admin",
  email: "admin@gue.test",
  role: "ADMIN",
  isActive: true
};
const customerUser = {
  id: "user-customer",
  fullName: "Test Customer",
  email: "customer@gue.test",
  role: "CUSTOMER",
  isActive: true
};

function makePrisma({ user = adminUser, products = [], orders = [] } = {}) {
  const calls = { createOrder: null, createProduct: null, productUpdate: 0 };
  const session = {
    id: "session-1",
    token: "test-token",
    userId: user.id,
    expiresAt: new Date(Date.now() + 60_000),
    user
  };
  const productRows = products.map((product) => ({ ...product }));
  const orderRows = orders.map((order) => ({ ...order }));
  const tx = {
    product: {
      findMany: async ({ where }) => productRows.filter((product) => where.id.in.includes(product.id) && product.active),
      update: async ({ where, data }) => {
        const product = productRows.find((row) => row.id === where.id);
        if (data.stock?.increment) product.stock += data.stock.increment;
        return product;
      },
      updateMany: async ({ where, data }) => {
        const product = productRows.find((row) => row.id === where.id && row.active && row.stock >= where.stock.gte);
        if (!product) return { count: 0 };
        product.stock -= data.stock.decrement;
        calls.productUpdate += 1;
        return { count: 1 };
      }
    },
    order: {
      findUnique: async ({ where }) => orderRows.find((order) => order.id === where.id) || null,
      update: async ({ where, data }) => {
        const order = orderRows.find((row) => row.id === where.id);
        Object.assign(order, data);
        return order;
      },
      create: async ({ data }) => {
        calls.createOrder = data;
        const order = { id: "order-1", status: "PLACED", ...data };
        orderRows.push(order);
        return order;
      }
    }
  };

  return {
    calls,
    products: productRows,
    session: {
      findUnique: async ({ where }) => where.token === session.token ? session : null,
      deleteMany: async () => ({ count: 0 }),
      create: async () => session
    },
    user: {
      findUnique: async () => null,
      count: async () => 1,
      findMany: async () => []
    },
    product: {
      findMany: async ({ where }) => productRows.filter((product) => !where?.active || product.active),
      create: async ({ data }) => {
        calls.createProduct = data;
        const product = { id: `product-${productRows.length + 1}`, ...data };
        productRows.push(product);
        return product;
      },
      count: async ({ where } = {}) => {
        let rows = productRows;
        if (where?.active !== undefined) rows = rows.filter((product) => product.active === where.active);
        if (where?.stock?.lte !== undefined) rows = rows.filter((product) => product.stock <= where.stock.lte);
        return rows.length;
      },
      updateMany: async () => ({ count: 0 }),
      findUnique: async () => null
    },
    order: {
      findMany: async () => orderRows,
      count: async ({ where } = {}) => where?.status === "PLACED" ? 1 : 0
    },
    rawMaterial: { count: async () => 2, findMany: async () => [] },
    $connect: async () => {},
    $transaction: async (callback) => callback(tx),
    $disconnect: async () => {}
  };
}

async function withServer(app, callback) {
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  try {
    await callback(`http://127.0.0.1:${address.port}`);
  } finally {
    server.close();
    await once(server, "close");
  }
}

test("health endpoint reports the API as live", async () => {
  await withServer(createApp({ prismaClient: makePrisma() }), async (baseUrl) => {
    const response = await fetch(`${baseUrl}/health`);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).status, "ok");
  });
});

test("readiness endpoint verifies a database connection", async () => {
  const prisma = makePrisma();
  let connected = false;
  prisma.$connect = async () => { connected = true; };
  await withServer(createApp({ prismaClient: prisma }), async (baseUrl) => {
    const response = await fetch(`${baseUrl}/health/ready`);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).database, "connected");
    assert.equal(connected, true);
  });
});

test("public catalog reads active products and returns numeric prices", async () => {
  const prisma = makePrisma({ products: [
    { id: "starter", name: "Starter feed", category: "Feed", sku: "STARTER", price: "12500.50", stock: 4, active: true },
    { id: "hidden", name: "Hidden product", category: "Feed", sku: "HIDDEN", price: "1", stock: 0, active: false }
  ] });

  await withServer(createApp({ prismaClient: prisma }), async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/ecommerce/products`);
    const products = await response.json();
    assert.equal(response.status, 200);
    assert.equal(products.length, 1);
    assert.equal(products[0].price, 12500.5);
    assert.equal(products[0].id, "starter");
  });
});

test("admin endpoints reject anonymous and non-admin requests", async () => {
  const anonymous = makePrisma();
  await withServer(createApp({ prismaClient: anonymous }), async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/admin/overview`);
    assert.equal(response.status, 401);
  });

  const customer = makePrisma({ user: customerUser });
  await withServer(createApp({ prismaClient: customer }), async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/admin/overview`, { headers: { Cookie: "gue_auth=test-token" } });
    assert.equal(response.status, 403);
  });
});

test("disabled accounts lose access to authenticated endpoints", async () => {
  const prisma = makePrisma({ user: { ...adminUser, isActive: false } });
  await withServer(createApp({ prismaClient: prisma }), async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/admin/overview`, { headers: { Cookie: "gue_auth=test-token" } });
    assert.equal(response.status, 401);
  });
});

test("admin overview aggregates dashboard counts", async () => {
  const prisma = makePrisma({ products: [
    { id: "one", active: true, stock: 2 },
    { id: "two", active: false, stock: 20 }
  ] });
  await withServer(createApp({ prismaClient: prisma }), async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/admin/overview`, { headers: { Cookie: "gue_auth=test-token" } });
    const summary = await response.json();
    assert.equal(response.status, 200);
    assert.deepEqual(summary, {
      products: 2,
      activeProducts: 1,
      orders: 0,
      placedOrders: 1,
      customers: 1,
      lowStockProducts: 1,
      inventoryItems: 2
    });
  });
});

test("admin can publish a validated product and rejects unsafe image URLs", async () => {
  const prisma = makePrisma();
  await withServer(createApp({ prismaClient: prisma }), async (baseUrl) => {
    const validResponse = await fetch(`${baseUrl}/api/admin/products`, {
      method: "POST",
      headers: { Cookie: "gue_auth=test-token", "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Catfish Feed",
        description: "Floating feed for catfish.",
        category: "Feed",
        sku: "CATFISH-50",
        price: 25000,
        stock: 12,
        imageUrl: "/bags-optimized.jpg",
        active: true
      })
    });
    assert.equal(validResponse.status, 201);
    assert.equal(prisma.calls.createProduct.price, 25000);

    const unsafeResponse = await fetch(`${baseUrl}/api/admin/products`, {
      method: "POST",
      headers: { Cookie: "gue_auth=test-token", "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Bad image", category: "Feed", sku: "BAD-IMAGE", price: 10, stock: 1, imageUrl: "//untrusted.example/image.jpg" })
    });
    assert.equal(unsafeResponse.status, 400);
  });
});

test("admin order transitions reject skips and cancellation restores stock", async () => {
  const prisma = makePrisma({
    products: [{ id: "starter", name: "Starter feed", price: "100", stock: 2, active: true }],
    orders: [{ id: "order-to-cancel", status: "PLACED", items: [{ productId: "starter", quantity: 2 }] }]
  });

  await withServer(createApp({ prismaClient: prisma }), async (baseUrl) => {
    const headers = { Cookie: "gue_auth=test-token", "Content-Type": "application/json" };
    const skipped = await fetch(`${baseUrl}/api/admin/orders/order-to-cancel/status`, {
      method: "PATCH", headers, body: JSON.stringify({ status: "DELIVERED" })
    });
    assert.equal(skipped.status, 409);
    assert.equal(prisma.products[0].stock, 2);

    const cancelled = await fetch(`${baseUrl}/api/admin/orders/order-to-cancel/status`, {
      method: "PATCH", headers, body: JSON.stringify({ status: "CANCELLED" })
    });
    assert.equal(cancelled.status, 200);
    assert.equal(prisma.products[0].stock, 4);
  });
});

test("admin cannot demote its own account", async () => {
  const prisma = makePrisma();
  await withServer(createApp({ prismaClient: prisma }), async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/admin/users/${adminUser.id}`, {
      method: "PATCH",
      headers: { Cookie: "gue_auth=test-token", "Content-Type": "application/json" },
      body: JSON.stringify({ role: "customer" })
    });
    assert.equal(response.status, 400);
  });
});

test("checkout uses database prices and decreases stock transactionally", async () => {
  const prisma = makePrisma({
    user: customerUser,
    products: [{ id: "starter", name: "Starter feed", price: "100.50", stock: 8, active: true }]
  });

  await withServer(createApp({ prismaClient: prisma }), async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/ecommerce/orders`, {
      method: "POST",
      headers: { Cookie: "gue_auth=test-token", "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: "starter", quantity: 2 }],
        deliveryAddress: "Wannune, Benue",
        recurring: false,
        clientPrice: 0.01
      })
    });
    assert.equal(response.status, 201);
    assert.equal(prisma.products[0].stock, 6);
    assert.equal(prisma.calls.createOrder.userId, customerUser.id);
    assert.equal(prisma.calls.createOrder.items.create[0].unitPrice, "100.50");
    assert.equal(prisma.calls.createOrder.invoice.create.amount, 201);
  });
});

test("checkout refuses quantities above stock without creating an order", async () => {
  const prisma = makePrisma({
    user: customerUser,
    products: [{ id: "starter", name: "Starter feed", price: "100", stock: 1, active: true }]
  });

  await withServer(createApp({ prismaClient: prisma }), async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/ecommerce/orders`, {
      method: "POST",
      headers: { Cookie: "gue_auth=test-token", "Content-Type": "application/json" },
      body: JSON.stringify({ items: [{ productId: "starter", quantity: 2 }], deliveryAddress: "Wannune, Benue" })
    });
    assert.equal(response.status, 409);
    assert.equal(prisma.products[0].stock, 1);
    assert.equal(prisma.calls.createOrder, null);
  });
});

test("public registration cannot create an administrator", async () => {
  const prisma = makePrisma();
  await withServer(createApp({ prismaClient: prisma }), async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName: "Test Admin", email: "new-admin@gue.test", password: "very-long-password", role: "admin" })
    });
    assert.equal(response.status, 400);
  });
});

test("password hashes verify safely and reject malformed hashes", async () => {
  const password = "a-strong-test-password";
  const encoded = await hashPassword(password, "fixed-salt");
  assert.equal(await verifyPassword(password, encoded), true);
  assert.equal(await verifyPassword("wrong-password", encoded), false);
  assert.equal(await verifyPassword(password, "malformed"), false);
});

test("cookie parser keeps equals signs and tolerates malformed encoding", () => {
  assert.deepEqual(parseCookies("gue_auth=abc%3D123; theme=dark"), { gue_auth: "abc=123", theme: "dark" });
  assert.deepEqual(parseCookies("broken=%E0%A4%A"), { broken: "%E0%A4%A" });
});
