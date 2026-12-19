"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { API_BASE_URL } from "../lib/products";
import { getClientSession } from "../lib/session";
import styles from "./AdminDashboard.module.css";

const sections = [
  { id: "overview", label: "Overview", mark: "⌂" },
  { id: "products", label: "Products", mark: "▦" },
  { id: "orders", label: "Orders", mark: "↗" },
  { id: "inventory", label: "Inventory", mark: "▤" },
  { id: "users", label: "Accounts", mark: "♙" }
];
const orderStatuses = [
  ["PLACED", "Placed"],
  ["STOCK_CONFIRMED", "Stock confirmed"],
  ["PRODUCTION_NOTIFIED", "Production notified"],
  ["DISPATCH_ASSIGNED", "Dispatch assigned"],
  ["IN_TRANSIT", "In transit"],
  ["DELIVERED", "Delivered"],
  ["CANCELLED", "Cancelled"]
];
const orderTransitions = {
  PLACED: ["STOCK_CONFIRMED", "DISPATCH_ASSIGNED", "CANCELLED"],
  STOCK_CONFIRMED: ["PRODUCTION_NOTIFIED", "DISPATCH_ASSIGNED", "CANCELLED"],
  PRODUCTION_NOTIFIED: ["DISPATCH_ASSIGNED", "CANCELLED"],
  DISPATCH_ASSIGNED: ["IN_TRANSIT", "CANCELLED"],
  IN_TRANSIT: ["DELIVERED", "CANCELLED"],
  DELIVERED: [],
  CANCELLED: []
};
const accountRoles = ["customer", "farmer", "staff", "manager", "warehouse", "operator", "qc", "dispatch", "finance", "farm-staff", "sales", "admin"];

const emptyProduct = {
  name: "",
  description: "",
  category: "Feed",
  sku: "",
  price: "",
  stock: "0",
  imageUrl: "/product-starter.jpg",
  active: true
};
const emptyMaterial = { name: "", quantityKg: "0", reorderLevelKg: "0" };

function money(value) {
  return `₦${Number(value || 0).toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;
}

function date(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

function readableStatus(value) {
  return String(value || "").toLowerCase().replaceAll("_", " ").replaceAll("-", " ");
}

function getErrorMessage(payload, fallback) {
  if (typeof payload?.error === "string") return payload.error;
  const fields = payload?.error?.fieldErrors;
  if (fields) {
    const first = Object.values(fields).flat().find(Boolean);
    if (first) return first;
  }
  return fallback;
}

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: "include",
    cache: "no-store",
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers
    }
  });
  if (response.status === 204) return null;
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(getErrorMessage(payload, "The request could not be completed."));
  return payload;
}

export default function AdminDashboardClient() {
  const router = useRouter();
  const [session, setSession] = useState(null);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [section, setSection] = useState("overview");
  const [overview, setOverview] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [productForm, setProductForm] = useState(null);
  const [materialForm, setMaterialForm] = useState(null);

  async function loadDashboard() {
    setLoading(true);
    try {
      const [summary, productRows, orderRows, inventoryRows, userRows] = await Promise.all([
        apiRequest("/api/admin/overview"),
        apiRequest("/api/admin/products"),
        apiRequest("/api/admin/orders"),
        apiRequest("/api/admin/inventory"),
        apiRequest("/api/admin/users")
      ]);
      setOverview(summary);
      setProducts(productRows);
      setOrders(orderRows);
      setInventory(inventoryRows);
      setUsers(userRows);
      setNotice("");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not load the admin dashboard.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    getClientSession().then((currentSession) => {
      if (!active) return;
      setSession(currentSession);
      setSessionChecked(true);
      if (currentSession?.role === "admin") loadDashboard();
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;
    return products.filter((product) => `${product.name} ${product.sku} ${product.category}`.toLowerCase().includes(query));
  }, [products, search]);

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return orders;
    return orders.filter((order) => `${order.id} ${order.user?.fullName} ${order.user?.email} ${order.status}`.toLowerCase().includes(query));
  }, [orders, search]);

  const filteredInventory = useMemo(() => {
    const query = search.trim().toLowerCase();
    return query ? inventory.filter((item) => item.name.toLowerCase().includes(query)) : inventory;
  }, [inventory, search]);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return query ? users.filter((user) => `${user.fullName} ${user.email} ${user.role}`.toLowerCase().includes(query)) : users;
  }, [users, search]);

  async function runAction(action, successMessage) {
    setSaving(true);
    setNotice("");
    try {
      await action();
      await loadDashboard();
      setNotice(successMessage);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "The change could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  async function saveProduct(event) {
    event.preventDefault();
    const { id, ...form } = productForm;
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      imageUrl: form.imageUrl || null
    };
    await runAction(async () => {
      await apiRequest(id ? `/api/admin/products/${encodeURIComponent(id)}` : "/api/admin/products", {
        method: id ? "PATCH" : "POST",
        body: JSON.stringify(payload)
      });
      setProductForm(null);
    }, id ? "Product updated." : "Product created.");
  }

  async function saveMaterial(event) {
    event.preventDefault();
    const payload = {
      name: materialForm.name.trim(),
      quantityKg: Number(materialForm.quantityKg),
      reorderLevelKg: Number(materialForm.reorderLevelKg)
    };
    const originalName = materialForm.originalName;
    await runAction(async () => {
      await apiRequest(originalName ? `/api/admin/inventory/${encodeURIComponent(originalName)}` : "/api/admin/inventory", {
        method: originalName ? "PATCH" : "POST",
        body: JSON.stringify(payload)
      });
      setMaterialForm(null);
    }, originalName ? "Inventory item updated." : "Inventory item saved.");
  }

  async function updateOrderStatus(orderId, status) {
    await runAction(async () => {
      await apiRequest(`/api/admin/orders/${encodeURIComponent(orderId)}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status })
      });
    }, "Order status updated.");
  }

  async function updateUser(userId, changes) {
    await runAction(async () => {
      await apiRequest(`/api/admin/users/${encodeURIComponent(userId)}`, {
        method: "PATCH",
        body: JSON.stringify(changes)
      });
    }, "Account updated.");
  }

  async function signOut() {
    try {
      await apiRequest("/api/auth/logout", { method: "POST" });
    } finally {
      router.push("/account");
      router.refresh();
    }
  }

  if (!sessionChecked) {
    return <main className={styles.loading}>Checking administrator access…</main>;
  }

  if (session?.role !== "admin") {
    return (
      <main className={styles.accessPage}>
        <section className={styles.accessCard}>
          <span className={styles.eyebrow}>Gue Smart Farming · Admin</span>
          <h1>Administrator access required</h1>
          <p>Sign in with an administrator account to manage products, orders, stock, and customer accounts.</p>
          <Link className={styles.primaryLink} href="/account?mode=signin&next=%2Fadmin">Sign in as administrator</Link>
          <Link className={styles.backLink} href="/">Return to the website</Link>
        </section>
      </main>
    );
  }

  const activeSection = sections.find((item) => item.id === section);
  const showSearch = ["products", "orders", "inventory", "users"].includes(section);

  return (
    <div className={styles.adminShell}>
      <aside className={styles.sidebar}>
        <Link href="/" className={styles.brand}>
          <Image src="/logo-optimized.png" alt="" width={35} height={44} priority />
          <span><strong>GUE</strong><small>SMART FARMING</small></span>
        </Link>
        <div className={styles.sidebarLabel}>WORKSPACE</div>
        <nav className={styles.sidebarNav} aria-label="Admin sections">
          {sections.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.navItem} ${section === item.id ? styles.navActive : ""}`}
              aria-current={section === item.id ? "page" : undefined}
              onClick={() => { setSection(item.id); setSearch(""); }}
            >
              <span className={styles.navMark} aria-hidden="true">{item.mark}</span>
              {item.label}
              {item.id === "orders" && overview?.placedOrders > 0 ? <span className={styles.navCount}>{overview.placedOrders}</span> : null}
            </button>
          ))}
        </nav>
        <div className={styles.sidebarBottom}>
          <div className={styles.adminIdentity}>
            <span className={styles.avatar}>{session.displayName?.slice(0, 1)?.toUpperCase() || "A"}</span>
            <span><strong>{session.displayName}</strong><small>Administrator</small></span>
          </div>
          <button type="button" className={styles.signOut} onClick={signOut}>Sign out</button>
        </div>
      </aside>

      <main className={styles.main}>
        <header className={styles.topbar}>
          <div>
            <span className={styles.eyebrow}>CONTROL CENTER</span>
            <h1>{activeSection?.label || "Overview"}</h1>
          </div>
          <div className={styles.topActions}>
            {showSearch ? (
              <label className={styles.searchBox}>
                <span aria-hidden="true">⌕</span>
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${activeSection.label.toLowerCase()}…`} />
              </label>
            ) : null}
            <button className={styles.refreshButton} type="button" onClick={loadDashboard} disabled={loading} aria-label="Refresh dashboard">
              <span aria-hidden="true">↻</span> {loading ? "Updating" : "Refresh"}
            </button>
            <Link className={styles.websiteLink} href="/" target="_blank">View website <span aria-hidden="true">↗</span></Link>
          </div>
        </header>

        {notice ? <div className={styles.notice} role="status">{notice}</div> : null}

        {section === "overview" ? (
          <section className={styles.content}>
            <div className={styles.welcomeRow}>
              <div>
                <h2>Welcome back, {session.displayName?.split(" ")[0] || "Admin"}</h2>
                <p>Here’s what’s happening across your store today.</p>
              </div>
              <button type="button" className={styles.primaryButton} onClick={() => { setProductForm({ ...emptyProduct }); setSection("products"); }}>＋ Add product</button>
            </div>

            <div className={styles.metricGrid}>
              <Metric label="Active products" value={overview?.activeProducts ?? "—"} helper={`${overview?.products ?? 0} in catalog`} mark="▦" tint="green" />
              <Metric label="Orders" value={overview?.orders ?? "—"} helper={`${overview?.placedOrders ?? 0} need attention`} mark="↗" tint="amber" />
              <Metric label="Customer accounts" value={overview?.customers ?? "—"} helper="Farmers and customers" mark="♙" tint="blue" />
              <Metric label="Low stock" value={overview?.lowStockProducts ?? "—"} helper={`${overview?.inventoryItems ?? 0} raw materials`} mark="▤" tint="rose" />
            </div>

            <div className={styles.overviewGrid}>
              <section className={styles.panel}>
                <div className={styles.panelHeading}><div><h3>Recent orders</h3><p>Latest customer activity</p></div><button type="button" className={styles.textButton} onClick={() => setSection("orders")}>All orders <span aria-hidden="true">→</span></button></div>
                {orders.length ? (
                  <div className={styles.recentList}>
                    {orders.slice(0, 5).map((order) => (
                      <div className={styles.recentRow} key={order.id}>
                        <span className={styles.orderIcon}>↗</span>
                        <span className={styles.recentInfo}><strong>{order.user?.fullName || "Customer"}</strong><small>{order.id} · {date(order.createdAt)}</small></span>
                        <span className={styles.recentAmount}>{money(order.invoice?.amount)}</span>
                        <span className={`${styles.statusPill} ${styles[`status_${String(order.status).toLowerCase()}`] || ""}`}>{readableStatus(order.status)}</span>
                      </div>
                    ))}
                  </div>
                ) : <EmptyState title="No orders yet" text="New customer orders will appear here." />}
              </section>

              <section className={styles.panel}>
                <div className={styles.panelHeading}><div><h3>Stock watch</h3><p>Products to review</p></div><button type="button" className={styles.textButton} onClick={() => setSection("products")}>Manage stock <span aria-hidden="true">→</span></button></div>
                {products.filter((product) => product.active && product.stock <= 5).slice(0, 6).length ? (
                  <div className={styles.stockList}>
                    {products.filter((product) => product.active && product.stock <= 5).slice(0, 6).map((product) => (
                      <div className={styles.stockRow} key={product.id}>
                        <Image src={product.imageUrl || "/bags-optimized.jpg"} alt="" width={46} height={46} />
                        <span><strong>{product.name}</strong><small>{product.sku}</small></span>
                        <b className={product.stock === 0 ? styles.stockEmpty : styles.stockLow}>{product.stock} left</b>
                      </div>
                    ))}
                  </div>
                ) : <EmptyState title="Stock looks good" text="No active product is at the low-stock threshold." />}
              </section>
            </div>

            <section className={styles.quickActions}>
              <h3>Quick actions</h3>
              <div>
                <QuickAction mark="＋" title="Add a product" text="Publish a product to the shop" onClick={() => { setProductForm({ ...emptyProduct }); setSection("products"); }} />
                <QuickAction mark="↗" title="Review orders" text="Update delivery and order status" onClick={() => setSection("orders")} />
                <QuickAction mark="▤" title="Update inventory" text="Record raw material levels" onClick={() => { setMaterialForm({ ...emptyMaterial }); setSection("inventory"); }} />
              </div>
            </section>
          </section>
        ) : null}

        {section === "products" ? (
          <section className={styles.content}>
            <div className={styles.sectionIntro}><div><h2>Product catalog</h2><p>Control what customers see, the price, and available stock.</p></div><button className={styles.primaryButton} type="button" onClick={() => setProductForm({ ...emptyProduct })}>＋ Add product</button></div>
            <div className={styles.panel}>
              <div className={styles.tableMeta}><span>{filteredProducts.length} products</span><span>Customers only see active products</span></div>
              <div className={styles.tableWrap}><table className={styles.dataTable}>
                <thead><tr><th>Product</th><th>Price</th><th>Stock</th><th>Status</th><th><span className={styles.srOnly}>Actions</span></th></tr></thead>
                <tbody>{filteredProducts.map((product) => (
                  <tr key={product.id}>
                    <td><div className={styles.productCell}><Image src={product.imageUrl || "/bags-optimized.jpg"} alt="" width={54} height={54} /><span><strong>{product.name}</strong><small>{product.sku} · {product.category}</small></span></div></td>
                    <td className={styles.moneyCell}>{money(product.price)}</td>
                    <td><span className={product.stock <= 5 ? styles.stockLow : styles.stockGood}>{product.stock} units</span></td>
                    <td><span className={`${styles.statusPill} ${product.active ? styles.statusActive : styles.statusInactive}`}>{product.active ? "Active" : "Archived"}</span></td>
                    <td><div className={styles.rowActions}><button type="button" className={styles.textButton} onClick={() => setProductForm({ ...product, price: String(product.price), stock: String(product.stock) })}>Edit</button><button type="button" className={styles.textButton} onClick={() => runAction(() => apiRequest(`/api/admin/products/${encodeURIComponent(product.id)}`, { method: "PATCH", body: JSON.stringify({ active: !product.active }) }), product.active ? "Product archived." : "Product restored.")}>{product.active ? "Archive" : "Restore"}</button></div></td>
                  </tr>
                ))}</tbody>
              </table>{!filteredProducts.length ? <EmptyState title="No products found" text="Try another search or add a product." /> : null}</div>
            </div>
          </section>
        ) : null}

        {section === "orders" ? (
          <section className={styles.content}>
            <div className={styles.sectionIntro}><div><h2>Order management</h2><p>Review customer orders and move them through fulfilment.</p></div><span className={styles.countBadge}>{overview?.placedOrders || 0} new</span></div>
            <div className={styles.panel}>
              <div className={styles.tableMeta}><span>{filteredOrders.length} orders</span><span>Most recent first · Showing up to 200</span></div>
              <div className={styles.tableWrap}><table className={styles.dataTable}>
                <thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
                <tbody>{filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td><strong>{order.id}</strong><small className={styles.cellSub}>{date(order.createdAt)}</small></td>
                    <td><strong>{order.user?.fullName || "Unknown customer"}</strong><small className={styles.cellSub}>{order.user?.email}</small></td>
                    <td>{order.items?.reduce((sum, item) => sum + item.quantity, 0) || 0} items</td>
                    <td className={styles.moneyCell}>{money(order.invoice?.amount)}</td>
                    <td><select className={styles.statusSelect} aria-label={`Status for order ${order.id}`} value={order.status} disabled={saving || !orderTransitions[order.status]?.length} onChange={(event) => updateOrderStatus(order.id, event.target.value)}>{orderStatuses.filter(([value]) => value === order.status || orderTransitions[order.status]?.includes(value)).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></td>
                  </tr>
                ))}</tbody>
              </table>{!filteredOrders.length ? <EmptyState title="No orders found" text="Orders placed by customers will show up here." /> : null}</div>
            </div>
          </section>
        ) : null}

        {section === "inventory" ? (
          <section className={styles.content}>
            <div className={styles.sectionIntro}><div><h2>Raw material inventory</h2><p>Keep ingredient quantities and reorder thresholds up to date.</p></div><button className={styles.primaryButton} type="button" onClick={() => setMaterialForm({ ...emptyMaterial })}>＋ Add material</button></div>
            <div className={styles.panel}>
              <div className={styles.tableMeta}><span>{filteredInventory.length} materials</span><span>Low stock is based on each reorder level</span></div>
              <div className={styles.tableWrap}><table className={styles.dataTable}>
                <thead><tr><th>Material</th><th>On hand</th><th>Reorder at</th><th>Stock status</th><th><span className={styles.srOnly}>Actions</span></th></tr></thead>
                <tbody>{filteredInventory.map((item) => {
                  const low = item.quantityKg <= item.reorderLevelKg;
                  return <tr key={item.name}><td><strong>{item.name}</strong></td><td>{Number(item.quantityKg).toLocaleString("en-NG")} kg</td><td>{Number(item.reorderLevelKg).toLocaleString("en-NG")} kg</td><td><span className={`${styles.statusPill} ${low ? styles.statusWarning : styles.statusActive}`}>{low ? "Reorder" : "In stock"}</span></td><td><div className={styles.rowActions}><button type="button" className={styles.textButton} onClick={() => setMaterialForm({ ...item, quantityKg: String(item.quantityKg), reorderLevelKg: String(item.reorderLevelKg), originalName: item.name })}>Edit</button><button type="button" className={styles.textButtonDanger} onClick={() => { if (window.confirm(`Remove ${item.name} from inventory?`)) runAction(() => apiRequest(`/api/admin/inventory/${encodeURIComponent(item.name)}`, { method: "DELETE" }), "Inventory item removed."); }}>Remove</button></div></td></tr>;
                })}</tbody>
              </table>{!filteredInventory.length ? <EmptyState title="No raw materials" text="Add ingredients to begin tracking stock." /> : null}</div>
            </div>
          </section>
        ) : null}

        {section === "users" ? (
          <section className={styles.content}>
            <div className={styles.sectionIntro}><div><h2>Customer and team accounts</h2><p>Manage roles and disable accounts that should no longer sign in.</p></div><span className={styles.countBadge}>{users.length} accounts</span></div>
            <div className={styles.panel}>
              <div className={styles.tableMeta}><span>{filteredUsers.length} accounts</span><span>Admin changes take effect on the next request</span></div>
              <div className={styles.tableWrap}><table className={styles.dataTable}>
                <thead><tr><th>Account</th><th>Role</th><th>Joined</th><th>Access</th><th><span className={styles.srOnly}>Actions</span></th></tr></thead>
                <tbody>{filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td><div className={styles.accountCell}><span className={styles.avatar}>{user.fullName?.slice(0, 1)?.toUpperCase() || "?"}</span><span><strong>{user.fullName}</strong><small>{user.email}</small></span></div></td>
                    <td><select className={styles.roleSelect} aria-label={`Role for ${user.fullName}`} value={user.role} disabled={saving || user.id === session.userId} onChange={(event) => updateUser(user.id, { role: event.target.value })}>{accountRoles.map((role) => <option key={role} value={role}>{role.replaceAll("-", " ")}</option>)}</select></td>
                    <td>{date(user.createdAt)}</td>
                    <td><span className={`${styles.statusPill} ${user.isActive ? styles.statusActive : styles.statusInactive}`}>{user.isActive ? "Enabled" : "Disabled"}</span></td>
                    <td><button type="button" className={user.isActive ? styles.textButtonDanger : styles.textButton} disabled={saving || user.id === session.userId} onClick={() => updateUser(user.id, { isActive: !user.isActive })}>{user.isActive ? "Disable" : "Enable"}</button></td>
                  </tr>
                ))}</tbody>
              </table>{!filteredUsers.length ? <EmptyState title="No accounts found" text="Try another search." /> : null}</div>
            </div>
          </section>
        ) : null}
      </main>

      {productForm ? (
        <div className={styles.modalBackdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) setProductForm(null); }}>
          <form className={styles.modal} onSubmit={saveProduct} role="dialog" aria-modal="true" aria-labelledby="product-form-title">
            <div className={styles.modalHeader}><div><span className={styles.eyebrow}>CATALOG</span><h2 id="product-form-title">{productForm.id ? "Edit product" : "Add product"}</h2></div><button type="button" className={styles.closeButton} aria-label="Close form" onClick={() => setProductForm(null)}>×</button></div>
            <div className={styles.formGrid}>
              <label className={styles.formField}>Product name<input required minLength={2} maxLength={160} value={productForm.name} onChange={(event) => setProductForm({ ...productForm, name: event.target.value })} /></label>
              <label className={styles.formField}>SKU<input required minLength={2} maxLength={80} pattern="[A-Za-z0-9_-]+" value={productForm.sku} onChange={(event) => setProductForm({ ...productForm, sku: event.target.value })} /></label>
              <label className={styles.formField}>Category<input required value={productForm.category} onChange={(event) => setProductForm({ ...productForm, category: event.target.value })} /></label>
              <label className={styles.formField}>Price (NGN)<input required type="number" min="0.01" step="0.01" value={productForm.price} onChange={(event) => setProductForm({ ...productForm, price: event.target.value })} /></label>
              <label className={styles.formField}>Available units<input required type="number" min="0" step="1" value={productForm.stock} onChange={(event) => setProductForm({ ...productForm, stock: event.target.value })} /></label>
              <label className={styles.formField}>Product image path<input placeholder="/bags-optimized.jpg" value={productForm.imageUrl || ""} onChange={(event) => setProductForm({ ...productForm, imageUrl: event.target.value })} /><small>Copy an image into apps/web/public and enter its /public path.</small></label>
              <label className={`${styles.formField} ${styles.fullWidth}`}>Description<textarea rows={3} maxLength={2000} value={productForm.description || ""} onChange={(event) => setProductForm({ ...productForm, description: event.target.value })} /></label>
              <label className={`${styles.checkField} ${styles.fullWidth}`}><input type="checkbox" checked={productForm.active} onChange={(event) => setProductForm({ ...productForm, active: event.target.checked })} /> Show this product in the public shop</label>
            </div>
            <div className={styles.modalActions}><button type="button" className={styles.secondaryButton} onClick={() => setProductForm(null)}>Cancel</button><button className={styles.primaryButton} type="submit" disabled={saving}>{saving ? "Saving…" : "Save product"}</button></div>
          </form>
        </div>
      ) : null}

      {materialForm ? (
        <div className={styles.modalBackdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) setMaterialForm(null); }}>
          <form className={styles.modal} onSubmit={saveMaterial} role="dialog" aria-modal="true" aria-labelledby="material-form-title">
            <div className={styles.modalHeader}><div><span className={styles.eyebrow}>WAREHOUSE</span><h2 id="material-form-title">{materialForm.originalName ? "Edit material" : "Add raw material"}</h2></div><button type="button" className={styles.closeButton} aria-label="Close form" onClick={() => setMaterialForm(null)}>×</button></div>
            <div className={styles.formGrid}>
              <label className={`${styles.formField} ${styles.fullWidth}`}>Material name<input required minLength={2} value={materialForm.name} onChange={(event) => setMaterialForm({ ...materialForm, name: event.target.value })} /></label>
              <label className={styles.formField}>Quantity on hand (kg)<input required type="number" min="0" step="0.01" value={materialForm.quantityKg} onChange={(event) => setMaterialForm({ ...materialForm, quantityKg: event.target.value })} /></label>
              <label className={styles.formField}>Reorder threshold (kg)<input required type="number" min="0" step="0.01" value={materialForm.reorderLevelKg} onChange={(event) => setMaterialForm({ ...materialForm, reorderLevelKg: event.target.value })} /></label>
            </div>
            <div className={styles.modalActions}><button type="button" className={styles.secondaryButton} onClick={() => setMaterialForm(null)}>Cancel</button><button className={styles.primaryButton} type="submit" disabled={saving}>{saving ? "Saving…" : "Save material"}</button></div>
          </form>
        </div>
      ) : null}
    </div>
  );
}

function Metric({ label, value, helper, mark, tint }) {
  return <article className={styles.metricCard}><span className={`${styles.metricMark} ${styles[`metric_${tint}`]}`}>{mark}</span><span className={styles.metricLabel}>{label}</span><strong>{value}</strong><small>{helper}</small></article>;
}

function EmptyState({ title, text }) {
  return <div className={styles.emptyState}><span aria-hidden="true">▤</span><strong>{title}</strong><p>{text}</p></div>;
}

function QuickAction({ mark, title, text, onClick }) {
  return <button type="button" className={styles.quickAction} onClick={onClick}><span>{mark}</span><strong>{title}</strong><small>{text}</small><b aria-hidden="true">→</b></button>;
}
