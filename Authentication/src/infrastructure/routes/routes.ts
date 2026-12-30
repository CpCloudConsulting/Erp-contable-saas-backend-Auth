import { Router } from "express";
import { AuthController } from "../controllers/Controller";
import { createAuthenticate } from "../middleware/auth.middleware";
import { requirePermission } from "../middleware/permission.middleware";

const router = Router();
const controller = new AuthController();
const authenticate = createAuthenticate();


router.post("/user", authenticate, requirePermission("USERS_CREATE"),controller.CreateUser.bind(controller));
router.get("/clients", authenticate, requirePermission("CLIENTS_READ"), controller.ListClients.bind(controller));
router.post("/clients", authenticate, requirePermission("CLIENTS_CREATE"), controller.CreateClient.bind(controller));
router.get("/client/:id", authenticate, requirePermission("CLIENTS_READ"), controller.ClientById.bind(controller));

router.post("/stylist", authenticate, requirePermission("STYLISTS_CREATE"), controller.CreateStylist.bind(controller));
router.get("/stylist", authenticate, requirePermission("STYLISTS_READ"), controller.ListStylist.bind(controller));
router.get("/stylist/:id", authenticate, requirePermission("STYLISTS_READ"), controller.StylistById.bind(controller));
router.put("/stylist/:id", authenticate, requirePermission("STYLISTS_UPDATE"), controller.UpdateStylist.bind(controller));

router.post("/services", authenticate, requirePermission("SERVICES_CREATE"), controller.CreateServices.bind(controller));
router.get("/services", authenticate, requirePermission("SERVICES_READ"), controller.ListServices.bind(controller));
router.get("/service/:id", authenticate, requirePermission("SERVICES_READ"), controller.ServiceById.bind(controller));
router.put("/service/:id", authenticate, requirePermission("SERVICES_UPDATE"), controller.UpdateService.bind(controller));

router.post("/products", authenticate, requirePermission("PRODUCTS_CREATE"), controller.CreateProducts.bind(controller));
router.get("/products", authenticate, requirePermission("PRODUCTS_READ"), controller.ListProducts.bind(controller));
router.get("/product/:id", authenticate, requirePermission("PRODUCTS_READ"), controller.ProductById.bind(controller));
router.put("/product/:id", authenticate, requirePermission("PRODUCTS_UPDATE"), controller.UpdateProduct.bind(controller));

router.post("/sales", authenticate, requirePermission("SALES_CREATE"), controller.CreateSale.bind(controller));
router.get("/locations", authenticate, requirePermission("SALES_CREATE"), controller.ListLocations.bind(controller));
router.get("/dashboard", authenticate, requirePermission("PRODUCTS_READ"), controller.GetDashboard.bind(controller));

router.get("/stylist-earnings/daily/:date", authenticate, requirePermission("STYLISTS_READ"), controller.GetStylistEarningsDaily.bind(controller));
router.get("/stylist-earnings/:id/:date", authenticate, requirePermission("STYLISTS_READ"), controller.GetStylistEarningsById.bind(controller));
router.post("/stylist-bonuses", authenticate, requirePermission("STYLISTS_CREATE"), controller.CreateStylistBonus.bind(controller));
router.post("/stylist-credit-notes", authenticate, requirePermission("STYLISTS_CREATE"), controller.CreateStylistCreditNote.bind(controller));
router.post("/stylist-payments", authenticate, requirePermission("STYLISTS_CREATE"), controller.CreateStylistPayment.bind(controller));

export default router;