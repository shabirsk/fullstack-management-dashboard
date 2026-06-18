import API from './axios';

export const getAnalytics = () => API.get('/dashboard/analytics');

export const getCategories = () => API.get('/categories');
