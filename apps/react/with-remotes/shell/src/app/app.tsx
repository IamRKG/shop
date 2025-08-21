// src/App.tsx
import * as React from "react";

// Start ALL federated imports immediately (parallel preloading)
const catalogPromise = import("catalog/Module");
const cartPromise    = import("cart/Module");
const authPromise    = import("auth/Module");
const accountPromise = import("account/Module");

// lazy() reuses the already-started promises
const Catalog = React.lazy(() => catalogPromise);
const Cart    = React.lazy(() => cartPromise);
const Auth    = React.lazy(() => authPromise);
const Account = React.lazy(() => accountPromise);

export default function App() {
  return (
    <React.Suspense fallback={<div style={{ padding: 12 }}>Booting widgets…</div>}>
      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "1fr 1fr" }}>
        <Catalog />
        <Cart />
        <Auth />
        <Account />
      </div>
    </React.Suspense>
  );
}
