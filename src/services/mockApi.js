import holdings from '../mock/holdings.json';
import capitalGains from '../mock/capitalGains.json';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockApi = {
  fetchHoldings: async (shouldFail = false) => {
    await delay(1000 + Math.random() * 500); // 1000 - 1500ms delay
    if (shouldFail) {
      throw new Error('Failed to fetch holdings. Server is temporarily unavailable.');
    }
    return JSON.parse(JSON.stringify(holdings));
  },
  
  fetchCapitalGains: async (shouldFail = false) => {
    await delay(1000 + Math.random() * 500); // 1000 - 1500ms delay
    if (shouldFail) {
      throw new Error('Failed to fetch capital gains. Server error (503).');
    }
    return JSON.parse(JSON.stringify(capitalGains));
  }
};
