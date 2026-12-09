/**
 * Copyright (c) 2020-present, Goldman Sachs
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import {
  type PlainObject,
  type ServerClientConfig,
  AbstractServerClient,
  isNonEmptyString,
} from '@finos/legend-shared';
import type {
  LightProvider,
  TerminalServicesResponse,
  FetchProductsParams,
} from './models/Provider.js';
import type { DataProductSearchResponse } from './models/DataProductSearchResult.js';
import type {
  SubscriptionRequest,
  SubscriptionResponse,
} from './models/Subscription.js';
import type {
  CartItem,
  CartItemRequest,
  CartItemResponse,
  CartSummary,
  DeleteCartItemResponse,
  PermissionAddonsSearchParams,
  PermissionAddonsSearchResponse,
  VendorAddonsSearchParams,
  VendorAddonsSearchResponse,
} from './models/Cart.js';
import type { OrderDetails } from './models/Order.js';
import type { FeedbackRequest, FeedbackResponse } from './models/Feedback.js';
import type {
  McpServerPage,
  McpServerToolsResponse,
} from './models/McpServer.js';
import type { V1_EntitlementsLakehouseEnvironmentType } from '@finos/legend-graph';
import {
  type TerminalProductOrderResponse,
  type OrderSearchRequest,
  type OrderSearchResponse,
  OrderStatusCategory,
} from './models/TerminalProductOrder.js';
import type { AutosuggestResponse } from './models/AutosuggestResult.js';
import type { TaxonomyTreeResponse } from './models/Taxonomy.js';
import {
  FieldSearchType,
  type FieldSearchRequest,
  type GroupedFieldSearchResponse,
} from './models/FieldSearch.js';
import type {
  DatasetSearchResponse,
  FieldSearchResponse,
} from './models/DatasetSearchResult.js';
import type { EntitySearchResponse } from './models/EntitySearchResult.js';
import { SearchType } from './models/SearchType.js';
import type { DataSpaceQualityResponse } from './models/DataSpaceQuality.js';
import type { DataProductQualityResponse } from './models/DataProductQuality.js';

export interface TrendingDataProductEntry {
  dataProductId?: string;
  deploymentId?: string;
  dataProductType: string;
  productName: string;
  productDescription?: string;
  dataProductName?: string;
  groupId?: string;
  artifactId?: string;
  versionId?: string;
  dataProductPath?: string;
  originType?: string;
  producerEnvironmentName?: string;
  producerEnvironmentType?: string;
  dataProductSource?: string;
  licenseTo?: string;
}

export interface MarketplaceServerClientConfig extends ServerClientConfig {
  serverUrl: string;
  subscriptionUrl: string;
}

/**
 * Server-side ordering for the search endpoints, so that it holds across pages
 * rather than only within the page that was returned.
 */
export type SearchSort = {
  sortBy: 'relevance' | 'name' | 'vendor';
  sortOrder: 'asc' | 'desc';
};

export class MarketplaceServerClient extends AbstractServerClient {
  subscriptionUrl: string;
  constructor(config: MarketplaceServerClientConfig) {
    super({
      ...config,
      baseUrl: config.serverUrl,
      networkClientOptions: {
        // NOTE: with the way we setup this server, we allow any (*) origin for CORS
        // so here we have to explicit omit credentials
        // See https://fetch.spec.whatwg.org/#concept-request-credentials-mode
        credentials: 'omit',
      },
    });

    this.subscriptionUrl = config.subscriptionUrl;
  }

  // ------------------------------------------- Vendors -------------------------------------------

  private _vendors = (): string => `${this.baseUrl}/v1/vendors`;

  getVendors = (): Promise<PlainObject<LightProvider>[]> =>
    this.get(this._vendors());

  private _products = (): string => `${this.baseUrl}/v1/workflow/products`;

  fetchProducts = async (
    params: FetchProductsParams,
  ): Promise<PlainObject<TerminalServicesResponse>> => {
    const queryParams: Record<string, string | number | boolean> = {
      kerberos: params.kerberos,
      product_type: params.product_type,
      preferred_products: params.preferred_products,
    };

    if (params.page_number !== undefined) {
      queryParams.page_number = params.page_number;
    }
    if (params.page_size !== undefined) {
      queryParams.page_size = params.page_size;
    }
    if (params.search !== undefined && params.search !== '') {
      queryParams.search = params.search;
    }

    return this.get<PlainObject<TerminalServicesResponse>>(
      this._products(),
      undefined,
      undefined,
      queryParams,
    );
  };

  // ------------------------------------------- Search -------------------------------------------

  private _search = (): string => `${this.baseUrl}/v1/search`;

  private readonly _entitySearch = (): string => `${this.baseUrl}/v1/search`;

  private _autosuggest = (): string => `${this.baseUrl}/v1/autosuggest`;

  /**
   * Shared query-param shape for `dataProductSearch` and `lakehouseAccessSearch` —
   * the two endpoints differ only in URL segment and default `searchType`.
   */
  private _buildSearchQueryParams(
    query: string,
    searchType: SearchType,
    searchFilters: string[],
    pageSize: number,
    pageNumber: number,
    showAll: boolean,
    sort?: SearchSort,
  ): Record<string, string | number | boolean | string[]> {
    return {
      query,
      search_type: searchType,
      ...(searchFilters.length > 0 ? { search_filters: searchFilters } : {}),
      page_size: pageSize,
      page_number: pageNumber,
      include_filter_metadata: true,
      show_all: showAll,
      ...(sort ? { sort_by: sort.sortBy, sort_order: sort.sortOrder } : {}),
    };
  }

  private _docQuality = (): string => `${this.baseUrl}/v1/doc-quality`;

  dataProductSearch = async (
    query: string,
    lakehouseEnv: V1_EntitlementsLakehouseEnvironmentType,
    searchType: SearchType = SearchType.HYBRID,
    searchFilters: string[] = [],
    pageSize: number = 12,
    pageNumber: number = 1,
    showAll: boolean = false,
  ): Promise<PlainObject<DataProductSearchResponse>> =>
    this.get<PlainObject<DataProductSearchResponse>>(
      `${this._search()}/dataProducts/${lakehouseEnv}`,
      {},
      undefined,
      this._buildSearchQueryParams(
        query,
        searchType,
        searchFilters,
        pageSize,
        pageNumber,
        showAll,
      ),
    );

  /**
   * Search DataSpaces only. The server enforces this scope, so Lakehouse Data
   * Products are never returned regardless of the filters supplied here.
   *
   * Unlike `dataProductSearch`/`lakehouseAccessSearch`, this endpoint is not scoped to a
   * Lakehouse deployment environment — DataSpaces are SDLC artifacts, not Lakehouse
   * deployments, so there is no environment to disambiguate.
   */
  dataSpaceSearch = async (
    query: string,
    searchType: SearchType = SearchType.HYBRID,
    searchFilters: string[] = [],
    pageSize: number = 12,
    pageNumber: number = 1,
    showAll: boolean = false,
    sort?: SearchSort,
  ): Promise<PlainObject<DataProductSearchResponse>> =>
    this.get<PlainObject<DataProductSearchResponse>>(
      `${this._search()}/dataSpaces`,
      {},
      undefined,
      this._buildSearchQueryParams(
        query,
        searchType,
        searchFilters,
        pageSize,
        pageNumber,
        showAll,
        sort,
      ),
    );

  /**
   * Search Lakehouse Data Products only, over the lightweight lexical path.
   * The server enforces `data_product_type=lakehouse`, so DataSpaces are never
   * returned regardless of the filters supplied here.
   */
  lakehouseAccessSearch = async (
    query: string,
    lakehouseEnv: V1_EntitlementsLakehouseEnvironmentType,
    options?: {
      searchType?: SearchType;
      searchFilters?: string[];
      pageSize?: number;
      pageNumber?: number;
      showAll?: boolean;
      sort?: SearchSort;
      signal?: AbortSignal;
    },
  ): Promise<PlainObject<DataProductSearchResponse>> =>
    this.get<PlainObject<DataProductSearchResponse>>(
      `${this._search()}/lakehouseAccess/${lakehouseEnv}`,
      options?.signal ? { signal: options.signal } : {},
      undefined,
      this._buildSearchQueryParams(
        query,
        options?.searchType ?? SearchType.FULL_TEXT,
        options?.searchFilters ?? [],
        options?.pageSize ?? 12,
        options?.pageNumber ?? 1,
        options?.showAll ?? false,
        options?.sort,
      ),
    );

  fieldSearch = async (
    lakehouseEnv: V1_EntitlementsLakehouseEnvironmentType,
    params: FieldSearchRequest,
    signal?: AbortSignal,
  ): Promise<PlainObject<GroupedFieldSearchResponse>> =>
    this.get<PlainObject<GroupedFieldSearchResponse>>(
      `${this._search()}/fields/${lakehouseEnv}/grouped`,
      signal ? { signal } : {},
      undefined,
      {
        query: params.query,
        search_type: params.searchType ?? FieldSearchType.HYBRID,
        page_size: params.pageSize ?? 12,
        page_number: params.pageNumber ?? 1,
        ...(params.dataProductTypes?.length
          ? { data_product_types: params.dataProductTypes }
          : {}),
      },
    );

  private _fetchAutosuggestions = async (
    endpoint: 'dataProducts' | 'lakehouseAccess',
    query: string,
    environment: string,
    limit: number,
    signal?: AbortSignal,
  ): Promise<AutosuggestResponse> =>
    this.get<AutosuggestResponse>(
      `${this._autosuggest()}/${endpoint}/${environment}`,
      signal ? { signal } : {},
      undefined,
      { query, limit },
    );

  getAutosuggestions = async (
    query: string,
    environment: string,
    limit: number = 5,
    signal?: AbortSignal,
  ): Promise<AutosuggestResponse> =>
    this._fetchAutosuggestions(
      'dataProducts',
      query,
      environment,
      limit,
      signal,
    );

  getLakehouseAccessAutosuggestions = async (
    query: string,
    environment: string,
    limit: number = 5,
    signal?: AbortSignal,
  ): Promise<AutosuggestResponse> =>
    this._fetchAutosuggestions(
      'lakehouseAccess',
      query,
      environment,
      limit,
      signal,
    );

  /**
   * Unlike the other autosuggest variants, this is not scoped to a Lakehouse deployment
   * environment — DataSpaces are SDLC artifacts, not Lakehouse deployments.
   */
  getDataSpaceAutosuggestions = async (
    query: string,
    limit: number = 5,
    signal?: AbortSignal,
  ): Promise<AutosuggestResponse> =>
    this.get<AutosuggestResponse>(
      `${this._autosuggest()}/dataSpaces`,
      signal ? { signal } : {},
      undefined,
      { query, limit },
    );

  datasetSearch = async (
    lakehouseEnv: V1_EntitlementsLakehouseEnvironmentType,
    groupId: string,
    artifactId: string,
    versionId: string,
    path: string,
    query: string,
    options?: { searchType?: string; pageSize?: number; pageNumber?: number },
  ): Promise<PlainObject<DatasetSearchResponse>> =>
    this.get<PlainObject<DatasetSearchResponse>>(
      `${this._search()}/datasets/${lakehouseEnv}/legacy`,
      undefined,
      undefined,
      {
        group_id: groupId,
        artifact_id: artifactId,
        version_id: versionId,
        path,
        query,
        search_type: options?.searchType ?? SearchType.HYBRID,
        page_size: options?.pageSize ?? 20,
        page_number: options?.pageNumber ?? 1,
      },
    );

  /**
   * Fetches the documentation-quality tier + breakdown for a legacy dataspace from Marketplace backend,
   * used to render the "AI Readiness Badge" on the dataspace page.
   *
   * The metrics this is scored on (description/executables/model-documentation coverage,
   * etc.) come from columns on the S2 product-metadata table that the search
   * product pipeline populates — that pipeline refreshes on a 15-minute cadence,
   * so a dataspace's badge can lag up to ~15 minutes behind a metadata change.
   *
   * Marketplace backend does no pre-computation: on each call it SELECTs the relevant columns for
   * this dataspace out of S2 and computes the tier/breakdown on the fly.
   */
  dataSpaceDocQuality = async (
    lakehouseEnv: V1_EntitlementsLakehouseEnvironmentType,
    groupId: string,
    artifactId: string,
    versionId: string,
    path: string,
    title: string | undefined,
  ): Promise<PlainObject<DataSpaceQualityResponse>> =>
    this.get<PlainObject<DataSpaceQualityResponse>>(
      `${this._docQuality()}/dataspace/${lakehouseEnv}`,
      undefined,
      undefined,
      {
        group_id: groupId,
        artifact_id: artifactId,
        version_id: versionId,
        path,
        title,
      },
    );

  /**
   * Fetches the documentation-quality tier + breakdown for a lakehouse data product from
   * Marketplace backend, used to render the "AI Readiness Badge" on the data product page.
   *
   * The metrics this is scored on (description/Access-Point-Group/Access-Point/attribute
   * coverage, etc.) come from columns on the S2 product/dataset/field metadata tables that the
   * search product pipeline populates — that pipeline refreshes on a 15-minute cadence, so a
   * data product's badge can lag up to ~15 minutes behind a metadata change.
   *
   * Marketplace backend does no pre-computation: on each call it SELECTs the relevant columns for
   * this data product out of S2 and computes the tier/breakdown on the fly.
   */
  dataProductDocQuality = async (
    lakehouseEnv: V1_EntitlementsLakehouseEnvironmentType,
    dataProductId: string,
    deploymentId: number,
    title: string | undefined,
  ): Promise<PlainObject<DataProductQualityResponse>> =>
    this.get<PlainObject<DataProductQualityResponse>>(
      `${this._docQuality()}/lakehouse/${lakehouseEnv}`,
      undefined,
      undefined,
      {
        data_product_id: dataProductId,
        deployment_id: deploymentId,
        title,
      },
    );

  legacyFieldSearch = async (
    lakehouseEnv: V1_EntitlementsLakehouseEnvironmentType,
    groupId: string,
    artifactId: string,
    versionId: string,
    path: string,
    options?: { searchType?: string; pageSize?: number; pageNumber?: number },
  ): Promise<PlainObject<FieldSearchResponse>> =>
    this.get<PlainObject<FieldSearchResponse>>(
      `${this._search()}/fields/${lakehouseEnv}/legacy`,
      undefined,
      undefined,
      {
        group_id: groupId,
        artifact_id: artifactId,
        version_id: versionId,
        path,
        search_type: options?.searchType ?? SearchType.HYBRID,
        page_size: options?.pageSize ?? 20,
        page_number: options?.pageNumber ?? 1,
      },
    );

  entitySearch = async (
    lakehouseEnv: V1_EntitlementsLakehouseEnvironmentType,
    query: string,
    options?: {
      groupId?: string;
      artifactId?: string;
      versionId?: string;
      path?: string;
      dataProductId?: string;
      deploymentId?: string;
      searchType?: string;
      pageSize?: number;
      pageNumber?: number;
      includePrimitiveFields?: boolean;
    },
  ): Promise<PlainObject<EntitySearchResponse>> =>
    this.get<PlainObject<EntitySearchResponse>>(
      `${this._entitySearch()}/entities/${lakehouseEnv}`,
      undefined,
      undefined,
      {
        query,
        group_id: options?.groupId,
        artifact_id: options?.artifactId,
        version_id: options?.versionId,
        path: options?.path,
        data_product_id: options?.dataProductId,
        deployment_id: options?.deploymentId,
        search_type: options?.searchType ?? SearchType.HYBRID,
        page_size: options?.pageSize ?? 10,
        page_number: options?.pageNumber ?? 1,
        include_primitive_fields: options?.includePrimitiveFields ?? true,
      },
    );

  // ------------------------------------------- Trending -------------------------------------------

  private readonly _analytics = (): string => `${this.baseUrl}/v1/analytics`;
  getTrendingDataProducts = async (
    lakehouseEnv: V1_EntitlementsLakehouseEnvironmentType,
  ): Promise<TrendingDataProductEntry[]> =>
    this.get<TrendingDataProductEntry[]>(
      `${this._analytics()}/top-products/${lakehouseEnv}`,
      undefined,
      undefined,
    );

  // ------------------------------------------- Taxonomy -------------------------------------------

  private _taxonomyTree = (): string => `${this.baseUrl}/v1/taxonomy/tree`;

  getTaxonomyTree = async (
    lakehouseEnv: V1_EntitlementsLakehouseEnvironmentType,
    searchQuery?: string | undefined,
    refresh: boolean = false,
  ): Promise<TaxonomyTreeResponse> => {
    const queryParams: Record<string, string | boolean> = {
      refresh,
    };
    if (searchQuery) {
      queryParams.search_query = searchQuery;
    }
    return this.get<TaxonomyTreeResponse>(
      `${this._taxonomyTree()}/${lakehouseEnv}`,
      undefined,
      undefined,
      queryParams,
    );
  };

  // ------------------------------------------- Subscriptions -----------------------------------------

  private _subscriptions = (user: string): string =>
    `${this.baseUrl}/v1/service/subscription/${user}`;

  getSubscriptions = async (
    user: string,
  ): Promise<PlainObject<SubscriptionResponse>> =>
    this.get<PlainObject<SubscriptionResponse>>(this._subscriptions(user));

  cancelSubscriptions = async (
    cancellationRequest: SubscriptionRequest,
  ): Promise<PlainObject<{ message: string }>> =>
    this.post(
      `${this.baseUrl}/v1/workflow/cancel/subscription`,
      cancellationRequest,
    );

  // ------------------------------------------- Cart -------------------------------------------

  private _cart = (user: string): string => `${this.baseUrl}/v1/cart/${user}`;

  getCart = async (
    user: string,
  ): Promise<PlainObject<Record<number, CartItem[]>>> =>
    this.get<PlainObject<Record<number, CartItem[]>>>(this._cart(user));

  getCartSummary = async (user: string): Promise<PlainObject<CartSummary>> =>
    this.get<PlainObject<CartSummary>>(`${this._cart(user)}/summary`);

  clearCart = async (user: string): Promise<void> =>
    this.delete(this._cart(user));

  deleteCartItem = async (
    user: string,
    cartId: number,
    confirmDelete?: boolean,
  ): Promise<PlainObject<DeleteCartItemResponse>> =>
    this.delete(
      `${this._cart(user)}/item/${cartId}`,
      {},
      {},
      undefined,
      confirmDelete ? { confirm_delete: true } : undefined,
    );

  addToCart = async (
    user: string,
    cartItemData: CartItemRequest,
  ): Promise<PlainObject<CartItemResponse>> =>
    this.post(this._cart(user), cartItemData);

  searchVendorAddons = async (
    user: string,
    providerName: string,
    params?: VendorAddonsSearchParams,
    signal?: AbortSignal,
  ): Promise<PlainObject<VendorAddonsSearchResponse>> => {
    const queryParams: Record<string, string | number | boolean> = {};

    if (params?.page !== undefined) {
      queryParams.page = params.page;
    }
    if (params?.page_size !== undefined) {
      queryParams.page_size = params.page_size;
    }
    if (isNonEmptyString(params?.search)) {
      queryParams.search = params.search;
    }
    if (params?.sort_by_price !== undefined) {
      queryParams.sort_by_price = params.sort_by_price;
    }

    return this.get<PlainObject<VendorAddonsSearchResponse>>(
      `${this._cart(user)}/vendor-addons/${encodeURIComponent(providerName)}`,
      signal ? { signal } : {},
      undefined,
      queryParams,
    );
  };

  getPermissionAddons = async (
    kerberos: string,
    providerName: string,
    params?: PermissionAddonsSearchParams,
    signal?: AbortSignal,
  ): Promise<PlainObject<PermissionAddonsSearchResponse>> => {
    const queryParams: Record<string, string | number | boolean> = {
      kerberos,
      provider_name: providerName,
    };

    if (params?.permission_id !== undefined) {
      queryParams.permission_id = params.permission_id;
    }
    if (params?.page !== undefined) {
      queryParams.page = params.page;
    }
    if (params?.page_size !== undefined) {
      queryParams.page_size = params.page_size;
    }
    if (isNonEmptyString(params?.search)) {
      queryParams.search = params.search;
    }
    if (params?.sort_by_price !== undefined) {
      queryParams.sort_by_price = params.sort_by_price;
    }

    return this.get<PlainObject<PermissionAddonsSearchResponse>>(
      `${this.baseUrl}/v1/workflow/products/permission-addons`,
      signal ? { signal } : {},
      undefined,
      queryParams,
    );
  };

  submitOrder = async (
    user: string,
    orderData: OrderDetails,
  ): Promise<PlainObject<unknown>> =>
    this.post(`${this.baseUrl}/v1/workflow/create/order`, orderData);

  // ------------------------------------------- Orders -------------------------------------------
  private _orders = (): string => `${this.baseUrl}/v1/workflow/fetch/orders`;

  fetchOrders = async (
    user: string,
    category: OrderStatusCategory = OrderStatusCategory.OPEN,
  ): Promise<PlainObject<TerminalProductOrderResponse>> =>
    this.get<PlainObject<TerminalProductOrderResponse>>(
      this._orders(),
      undefined,
      undefined,
      {
        kerberos: user,
        category,
      },
    );

  cancelOrder = async (cancelData: {
    order_id: string;
    kerberos: string;
    comments: string;
    process_instance_id: string;
  }): Promise<PlainObject<{ status_code: number; message: string }>> =>
    this.post(`${this.baseUrl}/v1/workflow/cancel/order`, cancelData);

  private _searchOrders = (): string =>
    `${this.baseUrl}/v1/workflow/search/orders`;

  searchOrders = async (
    searchRequest: OrderSearchRequest,
  ): Promise<PlainObject<OrderSearchResponse>> =>
    this.post(this._searchOrders(), searchRequest);

  // ------------------------------------------- Feedback -------------------------------------------

  private _feedback = (): string => `${this.baseUrl}/v1/feedback`;

  submitFeedback = async (
    feedbackData: FeedbackRequest,
  ): Promise<PlainObject<FeedbackResponse>> =>
    this.post(this._feedback(), feedbackData);

  // ------------------------------------------- MCP Registry -------------------------------------------

  private readonly _mcpServer = (): string =>
    `${this.baseUrl}/v1/llm-conversation-service/admin/api/mcp_server`;

  private readonly _token = (token: string): { Authorization: string } => ({
    Authorization: `Bearer ${token}`,
  });

  getMcpServers = async (
    page: number,
    pageSize: number,
    token: string,
  ): Promise<PlainObject<McpServerPage>> =>
    this.get(`${this._mcpServer()}/paginated`, {}, this._token(token), {
      page,
      page_size: pageSize,
    });

  getMcpServerTools = async (
    serverName: string,
    token: string,
  ): Promise<PlainObject<McpServerToolsResponse>> =>
    this.get(
      `${this._mcpServer()}/${encodeURIComponent(serverName)}/tools`,
      {},
      this._token(token),
    );
}
