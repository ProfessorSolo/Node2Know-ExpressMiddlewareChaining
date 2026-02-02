# Node2Know — Express Middleware Chaining

A minimal Express app demonstrating **route-level middleware chaining**.

Think of middleware like “security rings”:
1) log the attempt  
2) check ID  
3) check dress code  
4) let them into the VIP lounge

Each ring is a separate middleware function in its own file.

---

## ✅ Prereqs

- **Node.js**
- **npm**

Check:

```bash
node -v
npm -v
```

---

## 📦 Install

```bash
npm install
```

---

## ▶️ Run

```bash
npm start
```

---

## 🧪 Try it

Home page with links:
- `http://localhost:3000/`

Direct VIP lounge (try progressively):

1) Missing ID (fails Ring 2):
- `http://localhost:3000/vip-lounge`

2) Has ID but fails dress code (Ring 3):
- `http://localhost:3000/vip-lounge?id=platinum`

3) Passes all rings:
- `http://localhost:3000/vip-lounge?id=platinum&outfit=suit`

---

## 👀 Watch mode

```bash
npm run watch
```

Stop with:
- `Ctrl + C`

---

## 🧠 The pattern

```js
app.get("/vip-lounge", logger, authCheck, suitCheck, (req, res) => {
  res.send("Welcome to the Platinum Club.");
});
```

Order matters:
- middleware runs left-to-right
- any middleware can end the request early (401/403/etc.)
- `next()` passes control to the next ring

---

## 📁 Project Structure

```txt
.
├── app.js
├── package.json
└── middleware/
    ├── authCheck.js
    ├── logger.js
    └── suitCheck.js
```

---

## Repo

- https://github.com/ProfessorSolo/Node2Know-ExpressMiddlewareChaining.git

---

## License

**Node2Know-LEARN-1.0**
