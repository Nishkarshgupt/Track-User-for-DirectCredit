import API from './api';

let pageStartTime = null;

export const trackPageVisit = async (page) => {
  pageStartTime = Date.now();
  try {
    await API.post('/tracking/add', { page, type: 'visit', duration: 0 });
  } catch (err) { console.log(err); }
};

export const trackPageLeave = async (page) => {
  const duration = pageStartTime ? Math.floor((Date.now() - pageStartTime) / 1000) : 0;
  try {
    await API.post('/tracking/add', { page, type: 'leave', duration });
  } catch (err) { console.log(err); }
};

export const trackProductView = async (productId) => {
  try {
    await API.post('/tracking/add', { productId, type: 'view' });
  } catch (err) {
    console.log('Tracking error', err);
  }
};