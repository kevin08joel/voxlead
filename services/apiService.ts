import { CallRecord } from '../types';

const API_BASE_URL = 'http://localhost:8000';

export const apiService = {
    async getCalls(): Promise<CallRecord[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/calls`);
            if (!response.ok) throw new Error('Failed to fetch calls');
            return await response.json();
        } catch (error) {
            console.error('Error fetching calls:', error);
            return [];
        }
    },

    async saveCall(record: CallRecord): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/calls`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(record),
            });
            return response.ok;
        } catch (error) {
            console.error('Error saving call:', error);
            return false;
        }
    },

    async updateCall(id: string, record: CallRecord): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/calls/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(record),
            });
            return response.ok;
        } catch (error) {
            console.error('Error updating call:', error);
            return false;
        }
    },

    async getStats() {
        try {
            const response = await fetch(`${API_BASE_URL}/stats`);
            if (!response.ok) throw new Error('Failed to fetch stats');
            return await response.json();
        } catch (error) {
            console.error('Error fetching stats:', error);
            return null;
        }
    },

    async deleteCall(id: string): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/calls/${id}`, {
                method: 'DELETE',
            });
            return response.ok;
        } catch (error) {
            console.error('Error deleting call:', error);
            return false;
        }
    }
};
