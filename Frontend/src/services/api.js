const API_BASE_URL = 'http://localhost:8080/api';

export const authApi = {
  async register(username, password) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(errText || 'Registration failed');
    }
    return response.text();
  },

  async login(username, password) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
      credentials: 'include',
    });
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(errText || 'Login failed');
    }
    return response.json();
  },

  async logout() {
    const response = await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Logout failed');
    }
    return true;
  },

  async getCurrentUser() {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'GET',
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Unauthorized');
    }
    return response.json();
  },
};

export const leadApi = {
  async getLeads(page = 0, size = 10000) {
    const response = await fetch(`${API_BASE_URL}/leads?page=${page}&size=${size}`, {
      method: 'GET',
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch leads: ${response.statusText}`);
    }
    return response.json();
  },

  async createLead(lead) {
    const response = await fetch(`${API_BASE_URL}/leads`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(lead),
      credentials: 'include',
    });
    console.log(response);
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(errText || 'Failed to create lead');
    }
    return response.json();
  },

  async updateLead(id, lead) {
    const response = await fetch(`${API_BASE_URL}/leads/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(lead),
      credentials: 'include',
    });
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(errText || 'Failed to update lead');
    }
    return response.json();
  },

  async deleteLead(id) {
    const response = await fetch(`${API_BASE_URL}/leads/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(errText || 'Failed to delete lead');
    }
    return true;
  },

  async updateLeadStatus(id, status) {
    const response = await fetch(`${API_BASE_URL}/leads/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(status),
      credentials: 'include',
    });
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(errText || 'Failed to update lead status');
    }
    return response.json();
  },
};

export const analyticsApi = {
  async getSummary() {
    const response = await fetch(`${API_BASE_URL}/analytics/summary`, {
      method: 'GET',
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch summary: ${response.statusText}`);
    }
    return response.json();
  },

  async getStatusDistribution() {
    const response = await fetch(`${API_BASE_URL}/analytics/status-distribution`, {
      method: 'GET',
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch status distribution: ${response.statusText}`);
    }
    return response.json();
  },

  async getLeadsPerDay(days = 90) {
    const response = await fetch(`${API_BASE_URL}/analytics/daily-leads?days=${days}`, {
      method: 'GET',
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch leads per day: ${response.statusText}`);
    }
    return response.json();
  },
};

