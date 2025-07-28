const config = {
  api: import.meta.env.VITE_BASE_URL,
  options: {
    headers: { 'content-type': 'application/json' },
  },
};

const headers = (jwtToken: string): any => {
  return {
    headers: {
      'content-type': 'application/json',
      Authorization: `Bearer ${jwtToken}`,
    },
  };
};

const noAuthHeaders = {
  headers: {
    'content-type': 'application/json',
  },
};

const session = async (): Promise<string> => {
  const token = localStorage.getItem('jwtToken');
  if (!token) {
    throw new Error('No JWT token found in local storage');
  }
  return token;
};

const httpGet = async (endpoint: string) => {
  try {
    const jwtToken = await session();
    const url = `${config.api}${endpoint}`;
    const response = await fetch(url, {
      ...headers(jwtToken),
    });

    return await handleResponse(response);
  } catch (error) {
    console.error(error);
    throw new Error('GET request failed');
  }
};

const httpPost = async (endpoint: string, data?: any, requiresAuth = true) => {
  try {
    const jwtToken = requiresAuth ? await session() : null;
    const response = await fetch(`${config.api}${endpoint}`, {
      method: 'POST',
      body: data ? JSON.stringify(data) : null,
      ...(requiresAuth ? headers(jwtToken!) : noAuthHeaders),
    });
    return await handleResponse(response);
  } catch (error) {
    console.error(error);
  }
};

const httpPut = async (endpoint: string, data?: any) => {
  try {
    const jwtToken = await session();
    const response = await fetch(`${config.api}${endpoint}`, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : null,
      ...headers(jwtToken),
    });
    return await handleResponse(response);
  } catch (error) {
    console.error(error);
    throw new Error('PUT request failed');
  }
};

const httpDelete = async (endpoint: string) => {
  try {
    const jwtToken = await session();
    const response = await fetch(`${config.api}${endpoint}`, {
      method: 'DELETE',
      ...headers(jwtToken),
    });
    return await handleResponse(response);
  } catch (error) {
    console.error(error);
    throw new Error('DELETE request failed');
  }
};

const handleResponse = async (response: Response) => {
  if (response.ok) {
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return await response.json();
    }
    return await response.text();
  } else {
    const errorText = await response.text();
    throw new Error(errorText || `HTTP ${response.status}`);
  }
};

const ApiFetch = { httpGet, httpPost, httpPut, httpDelete };
export default ApiFetch;
