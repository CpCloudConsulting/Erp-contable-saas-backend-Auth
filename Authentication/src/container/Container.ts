import { PoolClient } from "pg";

import { PostgresUserRepository } from "../infrastructure/database/postgres-user.repository";
import { LoginUseCase } from "../application/use-cases/login/login.usecase";
import { BcryptPasswordService } from "../infrastructure/security/bcrypt-password.service";
import { JwtTokenService } from "../infrastructure/security/jwt-token.service";
import { JwtSecretProvider } from "../infrastructure/security/jwt-secret";
import { CreateUserUseCase } from "../application/use-cases/user/create.usecase";
import { CreateClientUseCase } from "../application/use-cases/clients/create-client.usecase";
import { ListClientUseCase } from "../application/use-cases/clients/list-client.usecase";
import { PostgresClientRepository } from "../infrastructure/database/postgres-client.repository";
import { CreateStylistUseCase } from "../application/use-cases/stylist/create-stylist.usecase";
import { ListStylistUseCase } from "../application/use-cases/stylist/list-stylist.usecase";
import { PostgresStylistRepository } from "../infrastructure/database/postgres-stylist.repository";
import { PostgresProductRepository } from "../infrastructure/database/postgres-product.repository";
import { CreateProductUseCase } from "../application/use-cases/products/create-product.usecase";
import { ListProductUseCase } from "../application/use-cases/products/list-product.usecase";
import { PostgresServiceRepository } from "../infrastructure/database/postgres-service.repository";
import { CreateServicesUseCase } from "../application/use-cases/services/create-services.usecase";
import { ListServicesUseCase } from "../application/use-cases/services/list-services.usecase";
import { CreateSaleUseCase } from "../application/use-cases/sale/create-sale.usecase";
import { PostgresSaleRepository } from "../infrastructure/database/postgres-sale.repository";
import { PostgresCoreRepository } from "../infrastructure/database/postgres-core.repository";
import { FindTenantUseCase } from "../application/use-cases/tenant/find-tenat.usecase";
import { PostgresLocationRepository } from "../infrastructure/database/postgres-locations.repository";
import { ListLocationsUseCase } from "../application/use-cases/locations/list-locations.usecase";
import { GetDashboardUseCase } from "../application/use-cases/dashboard/get-dashboard.usecase";
import { PostgresDashboardRepository } from "../infrastructure/database/postgres-dashboard.repository";
import { GetStylistEarningsDailyUseCase } from "../application/use-cases/stylist/get-stylist-earning-daily.usecase";
import { GetStylistEarningsByIdUseCase } from "../application/use-cases/stylist/get-stylist-earning-id.usecase";
import { CreateStylistBonusUseCase } from "../application/use-cases/stylist/create-stylist-bonus.usecase";
import { CreateStylistCreditNoteUseCase } from "../application/use-cases/stylist/create-stylist-credit-note.usecase";
import { CreateStylistPaymentUseCase } from "../application/use-cases/stylist/create-stylist-payment.usecase";
import { GetStylistByIdUseCase } from "../application/use-cases/stylist/get-stylist-by-id.usecase";
import { GetProductByIdUseCase } from "../application/use-cases/products/get-product-by-id.usecase";
import { GetClientByIdUseCase } from "../application/use-cases/clients/get-client-by-id.usecase";
import { GetServiceByIdUseCase } from "../application/use-cases/services/get-service-by-id.usecase";
import { UpdateProductUseCase } from "../application/use-cases/products/update-product.usecase";
import { UpdateServiceUseCase } from "../application/use-cases/services/update-service.usecase";
import { UpdateStylistUseCase } from "../application/use-cases/stylist/update-stylist.usecase";


export class Container {

  private readonly userRepository: PostgresUserRepository;
  private readonly clientRepository: PostgresClientRepository;
  private readonly stylistRepository: PostgresStylistRepository;
  private readonly productRepository: PostgresProductRepository;
  private readonly serviceRepository: PostgresServiceRepository;
  private readonly locationRepository: PostgresLocationRepository;
  private readonly saleRepository: PostgresSaleRepository;
  private readonly dashboardRepository: PostgresDashboardRepository;

  private readonly passwordService: BcryptPasswordService;
  private readonly tokenService: JwtTokenService;

  private readonly coreRepository: PostgresCoreRepository;

  public readonly login: LoginUseCase;
  public readonly user: CreateUserUseCase;
  public readonly client: CreateClientUseCase;
  public readonly createStylist: CreateStylistUseCase;
  public readonly listStylist: ListStylistUseCase;
  public readonly createProduct: CreateProductUseCase;
  public readonly listProduct: ListProductUseCase;
  public readonly createService: CreateServicesUseCase;
  public readonly listService: ListServicesUseCase;
  public readonly listClients: ListClientUseCase;
  public readonly createSale: CreateSaleUseCase;
  public readonly getTenant: FindTenantUseCase;
  public readonly listLocations: ListLocationsUseCase;
  public readonly getDashboard: GetDashboardUseCase;
  public readonly getStylistEarningsDaily: GetStylistEarningsDailyUseCase;
  public readonly getStylistEarningsById: GetStylistEarningsByIdUseCase;
  public readonly createStylistBonus: CreateStylistBonusUseCase;
  public readonly createStylistCreditNote: CreateStylistCreditNoteUseCase;
  public readonly createStylistPayment: CreateStylistPaymentUseCase;
  public readonly getStylistById: GetStylistByIdUseCase;
  public readonly getProductById: GetProductByIdUseCase;
  public readonly getClientById: GetClientByIdUseCase;
  public readonly getServiceById: GetServiceByIdUseCase;
  public readonly updatePoduct: UpdateProductUseCase;
  public readonly updateService: UpdateServiceUseCase;
  public readonly updateStylist: UpdateStylistUseCase;



  private constructor(
    client: PoolClient,
    tokenService: JwtTokenService,
  ) {

    // Repositories por request
    this.userRepository = new PostgresUserRepository(client);
    this.clientRepository = new PostgresClientRepository(client);
    this.stylistRepository = new PostgresStylistRepository(client);
    this.productRepository = new PostgresProductRepository(client);
    this.serviceRepository = new PostgresServiceRepository(client);
    this.saleRepository = new PostgresSaleRepository(client);
    this.locationRepository = new PostgresLocationRepository(client);
    this.dashboardRepository = new PostgresDashboardRepository(client);

    // Servicios
    this.passwordService = new BcryptPasswordService();

    // JWT reutilizable
    this.tokenService = tokenService;

    // Core
    this.coreRepository = new PostgresCoreRepository(client);

    // Use Cases
    this.login = new LoginUseCase(
      this.userRepository,
      this.passwordService,
      this.tokenService,
      this.coreRepository
    );

    this.user = new CreateUserUseCase(
      this.userRepository,
      this.passwordService
    );

    this.client = new CreateClientUseCase(
      this.clientRepository
    );

    this.createStylist = new CreateStylistUseCase(
      this.stylistRepository
    );

    this.listStylist = new ListStylistUseCase(
      this.stylistRepository
    );

    this.updateStylist = new UpdateStylistUseCase(
      this.stylistRepository
    )

    this.createProduct = new CreateProductUseCase(
      this.productRepository,
    );

    this.listProduct = new ListProductUseCase(
      this.productRepository,
    );

    this.getProductById = new GetProductByIdUseCase(
      this.productRepository
    );

    this.updatePoduct = new UpdateProductUseCase(
      this.productRepository
    )

    this.createService = new CreateServicesUseCase(
      this.serviceRepository
    );

    this.getServiceById = new GetServiceByIdUseCase(
      this.serviceRepository
    );

    this.listService = new ListServicesUseCase(
      this.serviceRepository
    );

    this.updateService = new UpdateServiceUseCase(
      this.serviceRepository
    );

    this.listClients = new ListClientUseCase(
      this.clientRepository
    );

    this.getClientById = new GetClientByIdUseCase(
      this.clientRepository
    );


    this.createSale = new CreateSaleUseCase(
      this.saleRepository
    );

    this.getTenant = new FindTenantUseCase(
      this.coreRepository
    );

    this.listLocations = new ListLocationsUseCase(
      this.locationRepository,
    );

    this.getDashboard = new GetDashboardUseCase(
      this.dashboardRepository,
    );

    this.getStylistEarningsDaily = new GetStylistEarningsDailyUseCase(
      this.stylistRepository,
    );

    this.getStylistEarningsById = new GetStylistEarningsByIdUseCase(
      this.stylistRepository,
    );

    this.createStylistBonus = new CreateStylistBonusUseCase(
      this.stylistRepository,
    );

    this.createStylistCreditNote = new CreateStylistCreditNoteUseCase(
      this.stylistRepository,
    );

    this.createStylistPayment = new CreateStylistPaymentUseCase(
      this.stylistRepository,
    );

    this.getStylistById = new GetStylistByIdUseCase(
      this.stylistRepository,
    );

  }

  private static jwtTokenService: JwtTokenService | null = null;

  private static async getTokenService(): Promise<JwtTokenService> {

    if (Container.jwtTokenService) {
      return Container.jwtTokenService;
    }

    const jwtSecretProvider = new JwtSecretProvider();
    const jwtSecret = await jwtSecretProvider.getSecret();
    Container.jwtTokenService = new JwtTokenService(jwtSecret);
    return Container.jwtTokenService;
  }

  public static async create(
    client: PoolClient,
  ): Promise<Container> {

    const tokenService = await Container.getTokenService();

    return new Container(
      client,
      tokenService,
    );
  }
}