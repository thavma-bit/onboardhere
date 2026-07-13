import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;
const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "registrations.json");

// Ensure data directory and file exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), "utf8");
}

app.use(express.json());

// Helper to read registrations
function readRegistrations() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, "utf8");
      return JSON.parse(data);
    }
  } catch (error) {
    console.error("Error reading registrations file:", error);
  }
  return [];
}

// Helper to write registrations
function writeRegistrations(data: any[]) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (error) {
    console.error("Error writing registrations file:", error);
    return false;
  }
}

// Default password fallback, can be configured via environment variable
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "THAVMA";

// Auth middleware
const requireAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || authHeader !== `Bearer ${ADMIN_PASSWORD}`) {
    res.status(401).json({ error: "Unauthorized access" });
    return;
  }
  next();
};

// --- API ROUTES ---

// 1. Verify Admin Password
app.post("/api/admin/verify", (req, res) => {
  const { password } = req.body;
  if (!password) {
    res.status(400).json({ error: "Password is required" });
    return;
  }

  if (password === ADMIN_PASSWORD) {
    res.json({ success: true, token: ADMIN_PASSWORD });
  } else {
    res.status(401).json({ error: "Invalid admin password" });
  }
});

// 2. Get All Registrations (Requires Admin)
app.get("/api/registrations", requireAdmin, (req, res) => {
  const registrations = readRegistrations();
  res.json({ registrations });
});

// 3. Create a New Registration (Public)
app.post("/api/registrations", (req, res) => {
  const {
    teenName,
    teenAge,
    registeredBy,
    parentName,
    parentPhone,
    emergencyContactName,
    emergencyContactPhone,
    equipment,
    couponCode,
  } = req.body;

  // Basic validation
  if (!teenName || !teenAge || !registeredBy || !parentName || !parentPhone || !emergencyContactName || !emergencyContactPhone || !equipment) {
    res.status(400).json({ error: "All required registration fields must be provided." });
    return;
  }

  const age = Number(teenAge);
  if (isNaN(age) || age < 12 || age > 20) {
    res.status(400).json({ error: "Registrant must be between 12 and 20 years old." });
    return;
  }

  // Calculate pricing
  const standardPrice = 35000;
  const earlyBirdPrice = 27000;
  const earlyBirdCutoff = new Date("2026-07-15T23:59:59-07:00");
  const now = new Date();

  // Determine base price based on date (before July 15)
  let basePrice = now <= earlyBirdCutoff ? earlyBirdPrice : standardPrice;

  // Apply Coupon Code
  const normalizedCoupon = (couponCode || "").trim().toUpperCase();
  let finalPrice = basePrice;
  let couponApplied = null;

  if (normalizedCoupon === "AGTEEN" || normalizedCoupon === "RCNTEEN") {
    finalPrice = 22000;
    couponApplied = normalizedCoupon;
  }

  const newRegistration = {
    id: `reg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    teenName: teenName.trim(),
    teenAge: age,
    registeredBy,
    parentName: parentName.trim(),
    parentPhone: parentPhone.trim(),
    emergencyContactName: emergencyContactName.trim(),
    emergencyContactPhone: emergencyContactPhone.trim(),
    equipment,
    couponCode: couponApplied,
    finalPrice,
    paymentStatus: "Unpaid", // Default Unpaid, edited by admin
    submittedAt: new Date().toISOString(),
  };

  const registrations = readRegistrations();
  registrations.push(newRegistration);
  
  if (writeRegistrations(registrations)) {
    res.status(201).json({ success: true, registration: newRegistration });
  } else {
    res.status(500).json({ error: "Failed to persist registration data." });
  }
});

// 4. Update Payment Status (Requires Admin)
app.patch("/api/registrations/:id/payment", requireAdmin, (req, res) => {
  const { id } = req.params;
  const { paymentStatus } = req.body;

  if (paymentStatus !== "Paid" && paymentStatus !== "Unpaid") {
    res.status(400).json({ error: "Invalid payment status. Must be 'Paid' or 'Unpaid'." });
    return;
  }

  const registrations = readRegistrations();
  const index = registrations.findIndex((r: any) => r.id === id);

  if (index === -1) {
    res.status(404).json({ error: "Registration record not found." });
    return;
  }

  registrations[index].paymentStatus = paymentStatus;
  
  if (writeRegistrations(registrations)) {
    res.json({ success: true, registration: registrations[index] });
  } else {
    res.status(500).json({ error: "Failed to update payment status." });
  }
});

// 5. Delete a Registration (Requires Admin)
app.delete("/api/registrations/:id", requireAdmin, (req, res) => {
  const { id } = req.params;
  const registrations = readRegistrations();
  const filtered = registrations.filter((r: any) => r.id !== id);

  if (registrations.length === filtered.length) {
    res.status(404).json({ error: "Registration record not found." });
    return;
  }

  if (writeRegistrations(filtered)) {
    res.json({ success: true, message: "Registration deleted successfully." });
  } else {
    res.status(500).json({ error: "Failed to delete registration record." });
  }
});

// 6. Public Stats Endpoint (for dynamic UI seat counts)
app.get("/api/public/stats", (req, res) => {
  const registrations = readRegistrations();
  const totalCount = registrations.length;
  res.json({
    totalCount,
    capacity: 25,
    seatsLeft: Math.max(25 - totalCount, 3), // Safeguard: show at least 3 seats left if full so people can still register/waitlist
  });
});

// --- VITE DEV / PRODUCTION MIDDLEWARE ---

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production assets from /dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
