import { Request, Response } from "express";
import { Container } from "../../container/Container";
import { coreContainer } from "../../container/core-container.instance";

export class AuthController {

  async doLogin(req: Request, res: Response) {
    const body = req.body;
    const services = await Container.create(req.dbClient!);
    const login = await services.login.execute(body, req.tenantSchema!);
    return res.json(login);
  }

  async CreateUser(req: Request, res: Response) {
    const body = req.body;
    const services = await Container.create(req.dbClient!);
    const user = await services.user.execute(body);
    return res.json(user);
  }

  async CreateClient(req: Request, res: Response) {
    const body = req.body;
    const services = await Container.create(req.dbClient!);
    const client = await services.client.execute(body);
    return res.json(client);
  }

  async CreateStylist(req: Request, res: Response) {
    const body = req.body;
    const services = await Container.create(req.dbClient!);
    const stylist = await services.createStylist.execute(body);
    return res.json(stylist);
  }

  async ListStylist(req: Request, res: Response) {
    const { companyId, sedeId } = req.query;
    if (
      typeof companyId !== 'string' ||
      typeof sedeId !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'companyId y sedeId son obligatorios'
      });
    }
    const services = await Container.create(req.dbClient!);
    const stylists = await services.listStylist.execute(companyId, sedeId);
    return res.json(stylists);
  }

  async StylistById(req: Request, res: Response) {
    const { companyId, sedeId } = req.query;
    const { id } = req.params;
    if (
      typeof companyId !== 'string' ||
      typeof sedeId !== 'string' ||
      typeof id !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'companyId, sedeId y id son obligatorios'
      });
    }
    const services = await Container.create(req.dbClient!);
    const stylist = await services.getStylistById.execute(companyId, sedeId, id);
    return res.json(stylist);
  }

  async UpdateStylist(req: Request, res: Response) {
  const { companyId, sedeId } = req.query;
  const body = req.body;

  if (
    typeof companyId !== 'string' ||
    typeof sedeId !== 'string' ||
    !body ||
    typeof body !== 'object' ||
    Array.isArray(body)
  ) {
    return res.status(400).json({
      success: false,
      message: 'companyId, sedeId y un objeto de actualización son obligatorios'
    });
  }

  if (!body.id || typeof body.id !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'El identificador del estilista es obligatorio'
    });
  }

  const services = await Container.create(req.dbClient!);
  const stylist = await services.updateStylist.execute(companyId, sedeId, body);
  return res.json(stylist);
}

  async ProductById(req: Request, res: Response) {
    const { companyId, sedeId } = req.query;
    const { id } = req.params;
    if (
      typeof companyId !== 'string' ||
      typeof sedeId !== 'string' ||
      typeof id !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'companyId, sedeId y id son obligatorios'
      });
    }
    const services = await Container.create(req.dbClient!);
    const product = await services.getProductById.execute(companyId, sedeId, id);
    return res.json(product);
  }

  async UpdateProduct(req: Request, res: Response) {
  const { companyId, sedeId } = req.query;
  const body = req.body;

  if (
    typeof companyId !== 'string' ||
    typeof sedeId !== 'string' ||
    !body ||
    typeof body !== 'object' ||
    Array.isArray(body)
  ) {
    return res.status(400).json({
      success: false,
      message: 'companyId, sedeId y un objeto de actualización son obligatorios'
    });
  }

  if (!body.id || typeof body.id !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'El identificador del producto es obligatorio'
    });
  }

  const services = await Container.create(req.dbClient!);
  const product = await services.updatePoduct.execute(companyId, sedeId, body);
  return res.json(product);
}

  async ServiceById(req: Request, res: Response) {
    const { companyId, sedeId } = req.query;
    const { id } = req.params;
    if (
      typeof companyId !== 'string' ||
      typeof sedeId !== 'string' ||
      typeof id !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'companyId, sedeId y id son obligatorios'
      });
    }
    const services = await Container.create(req.dbClient!);
    const service = await services.getServiceById.execute(companyId, sedeId, id);
    return res.json(service);
  }

  async UpdateService(req: Request, res: Response) {
  const { companyId, sedeId } = req.query;
  const body = req.body;

  if (
    typeof companyId !== 'string' ||
    typeof sedeId !== 'string' ||
    !body ||
    typeof body !== 'object' ||
    Array.isArray(body)
  ) {
    return res.status(400).json({
      success: false,
      message: 'companyId, sedeId y un objeto de actualización son obligatorios'
    });
  }

  if (!body.id || typeof body.id !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'El identificador del servicio es obligatorio'
    });
  }

  const services = await Container.create(req.dbClient!);
  const service = await services.updateService.execute(companyId, sedeId, body);
  return res.json(service);
}

  async ClientById(req: Request, res: Response) {
    const { companyId } = req.query;
    const { id } = req.params;
    if (
      typeof companyId !== 'string' ||
      typeof id !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'companyId, sedeId y id son obligatorios'
      });
    }
    const services = await Container.create(req.dbClient!);
    const client = await services.getClientById.execute(companyId, id);
    return res.json(client);
  }

  async CreateServices(req: Request, res: Response) {
    const body = req.body;
    const services = await Container.create(req.dbClient!);
    const service = await services.createService.execute(body);
    return res.json(service);
  }

  async CreateProducts(req: Request, res: Response) {
    const body = req.body;
    const services = await Container.create(req.dbClient!);
    const product = await services.createProduct.execute(body);
    return res.json(product);
  }

  async ListProducts(req: Request, res: Response) {
    const { companyId, sedeId } = req.query;
    if (
      typeof companyId !== 'string' ||
      typeof sedeId !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'companyId y sedeId son obligatorios'
      });
    }
    const services = await Container.create(req.dbClient!);
    const products = await services.listProduct.execute(companyId, sedeId);
    return res.json(products);
  }

  async ListServices(req: Request, res: Response) {
    const { companyId, sedeId } = req.query;
    if (
      typeof companyId !== 'string' ||
      typeof sedeId !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'companyId y sedeId son obligatorios'
      });
    }
    const services = await Container.create(req.dbClient!);
    const service = await services.listService.execute(companyId, sedeId);
    return res.json(service);
  }

  async ListClients(req: Request, res: Response) {
    const services = await Container.create(req.dbClient!);
    const clients = await services.listClients.execute();
    return res.json(clients);
  }

  async CreateSale(req: Request, res: Response) {
    const body = req.body;
    const services = await Container.create(req.dbClient!);
    const product = await services.createSale.execute(body);
    return res.json(product);
  }

  async GetTenant(req: Request, res: Response) {
    const { subdomain } = req.params;
    if (typeof subdomain !== 'string') {
      return res.status(400).json({
        message: 'El subdominio del tenant no es válido',
      });
    }
    const tenant = await coreContainer.findTenant.execute(subdomain);
    return res.json(tenant);
  }

  async ListLocations(req: Request, res: Response) {
    const services = await Container.create(req.dbClient!);
    const locations = await services.listLocations.execute();
    return res.json(locations);
  }

  async GetDashboard(req: Request, res: Response) {
    const { companyId, sedeId } = req.query;
    if (
      typeof companyId !== 'string' ||
      typeof sedeId !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'companyId y sedeId son obligatorios'
      });
    }
    const services = await Container.create(req.dbClient!);
    const service = await services.getDashboard.execute(companyId, sedeId);
    return res.json(service);
  }

  
async GetStylistEarningsDaily(req: Request, res: Response) {
    const { companyId, sedeId } = req.query;
    const { date } = req.params;

    console.log('Campos ingresados:', companyId, sedeId, date);

    if (
        typeof companyId !== 'string' ||
        typeof sedeId !== 'string' ||
        typeof date !== 'string'
    ) {
        return res.status(400).json({
            success: false,
            message: 'companyId, sedeId y date son obligatorios'
        });
    }

    const services = await Container.create(req.dbClient!);

    const service = await services.getStylistEarningsDaily.execute(
        companyId,
        sedeId,
        date
    );

    return res.json(service);
}


  async GetStylistEarningsById(req: Request, res: Response) {
    const { companyId, sedeId } = req.query;
    const { id, date } = req.params;
    if (
      typeof companyId !== 'string' ||
      typeof sedeId !== 'string' ||
      typeof date !== 'string' ||
      typeof id !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'companyId, sedeId, date y id son obligatorios'
      });
    }
    const services = await Container.create(req.dbClient!);
    const service = await services.getStylistEarningsById.execute(companyId, sedeId, id, date);
    return res.json(service);
  }

  async CreateStylistBonus(req: Request, res: Response) {
    const { companyId, sedeId } = req.query;
    const body = req.body;
    if (
      typeof companyId !== 'string' ||
      typeof sedeId !== 'string' 
    ) {
      return res.status(400).json({
        success: false,
        message: 'companyId y sedeId  son obligatorios'
      });
    }
    const services = await Container.create(req.dbClient!);
    const bonus = await services.createStylistBonus.execute(companyId, sedeId, body);
    return res.json(bonus);
  }

  async CreateStylistCreditNote(req: Request, res: Response) {
    const { companyId, sedeId } = req.query;
    const body = req.body;
    if (
      typeof companyId !== 'string' ||
      typeof sedeId !== 'string' 
    ) {
      return res.status(400).json({
        success: false,
        message: 'companyId y sedeId  son obligatorios'
      });
    }
    const services = await Container.create(req.dbClient!);
    const bonus = await services.createStylistCreditNote.execute(companyId, sedeId, body);
    return res.json(bonus);
  }

  async CreateStylistPayment(req: Request, res: Response) {
    const { companyId, sedeId } = req.query;
    const body = req.body;
    if (
      typeof companyId !== 'string' ||
      typeof sedeId !== 'string' 
    ) {
      return res.status(400).json({
        success: false,
        message: 'companyId y sedeId  son obligatorios'
      });
    }
    const services = await Container.create(req.dbClient!);
    const payment = await services.createStylistPayment.execute(companyId, sedeId, body);
    return res.json(payment);
  }


}