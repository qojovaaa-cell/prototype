import { CustomDashboardDO } from "@/types/common";
import { getToken } from "./service/tokenservice";

const api = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Generic API response type
interface ApiResponse<T = any> {
  data: T;
}

// API Error class for better error handling
class ApiError extends Error {
  constructor(
    public status: number,
    public message: string,
    public response?: Response
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Generic API client
class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private getHeaders(): Record<string, string> {
    const token = getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Token'] = token;
    }
    return headers;
  }

  private async request<T = any>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseUrl}/${endpoint}`;
      const config: RequestInit = {
        headers: this.getHeaders(),
        ...options,
      };

      const response = await fetch(url, config);

      if (!response.ok) {
        throw new ApiError(
          response.status,
          `HTTP ${response.status}: ${response.statusText}`,
          response
        );
      }

      const data = await response.json();
      return { data };
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      console.error(`Error making request to ${endpoint}:`, error);
      throw new ApiError(
        0,
        error instanceof Error ? error.message : 'Unknown error occurred'
      );
    }
  }

  // HTTP method helpers
  async get<T = any>(endpoint: string, params?: Record<string, string | number | boolean>): Promise<ApiResponse<T>> {
    let url = endpoint;
    if (params) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        searchParams.append(key, String(value));
      });
      url += `?${searchParams.toString()}`;
    }

    return this.request<T>(url, { method: 'GET' });
  }

  async post<T = any>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T = any>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T = any>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

// Create API client instance
const apiClient = new ApiClient(api);

// API functions using the reusable client
export const auth = async (
  endpoint: string,
  data?: { lang: string; username: string; password: string }
): Promise<ApiResponse> => {
  const root = 'auth';
  const fullEndpoint = `${root}/${endpoint}`;

  switch (endpoint) {
    case 'login':
      return apiClient.post(fullEndpoint, data);
    case 'mynavigation':
      return apiClient.get(fullEndpoint);
    default:
      throw new Error(`Unknown auth endpoint: ${endpoint}`);
  }
};

export const fetchWidget = async (widgetId: number): Promise<ApiResponse> => {
  return apiClient.get('widget/dashboard', {
    dashboardId: widgetId,
    custom: false
  });
};

export const getUserInfo = async (): Promise<ApiResponse> => {
  return apiClient.get('user');
};

export const fetchTableData = async (
  typeData: string,
  userId: number = 60,
  showHiddenDashboards: boolean = false
): Promise<ApiResponse> => {
  if (typeData === 'TEL_CUSTOM_DASHBOARD') {
    const { data: dataConvert }: ApiResponse<CustomDashboardDO[]> = await apiClient.get('custom-dashboard/list');
    const filteredDashboards: CustomDashboardDO[] = dataConvert.filter((item: CustomDashboardDO) => {
      const isUserExcluded: boolean =
        userId && item.shareExclude && Array.isArray(item.shareExclude) ? item.shareExclude.includes(userId) : false;

      return showHiddenDashboards ? isUserExcluded : !isUserExcluded;
    });

    return {
      data: filteredDashboards?.map((item: CustomDashboardDO) => {
        return {
          ...item,
          shortCut: item?.shortCut?.toString(),
          shareExclude: item?.shareExclude?.toString(),
        };
      }),
    };
  }
  return { data: [] };
};

export const getCustomDashboards = async (): Promise<ApiResponse> => {
  return apiClient.get('custom-dashboard/list');
};

export const fetchVirtualRanGaugeData = async (layer: string, params: any): Promise<ApiResponse> => {
  return apiClient.post(`weather/virtualraingauge/layer/${layer}`, params);
};

export const fetchMapData = async (
  request: any,
  dashboardWidget: any,
  { from, to }: { from: string; to: string },
  thresholdValues: any[] = []
): Promise<ApiResponse> => {
  const layer = []
  if (request.layer === 'map') {
    const params = {
      country: dashboardWidget.country,
      vendorId: dashboardWidget.vendorId,
      operVendTech: dashboardWidget.operVendTech,
      from: from,
      to: to,
      filterRain: false,
      filter: {
        id: dashboardWidget.masterFilterId,
        values: dashboardWidget.masterFilterDataId
      },
      threshold: thresholdValues,
      mainKPICon: dashboardWidget.mainKPICon,
    }
    const [vrg, site, link] = await Promise.all([
      fetchVirtualRanGaugeData('vrg', params),
      fetchVirtualRanGaugeData('site', params),
      fetchVirtualRanGaugeData('link', params),
    ]);
    if (vrg.data) layer.push(vrg.data);
    if (site.data) layer.push(site.data);
    if (link.data) layer.push(link.data);
    return { data: layer };
  }
  return { data: [] };
}

export { apiClient };