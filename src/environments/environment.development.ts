const getApiUrl = (): string => {
  if (typeof window !== 'undefined' && window.location) {
    const protocol = window.location.protocol || 'http:';
    const hostname = window.location.hostname || '192.168.29.8';
    return `${protocol}//${hostname}:5000/api`;
  }
  return 'http://localhost:5000/api';
};

export const environment = {
  production: false,
  apiUrl: getApiUrl()
};
