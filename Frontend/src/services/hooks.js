import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { analyticsApi } from './api';

export const useAnalyticsSummary = () => {
  return useQuery({
    queryKey: ['analyticsSummary'],
    queryFn: analyticsApi.getSummary,
  });
};

export const useStatusDistribution = () => {
  return useQuery({
    queryKey: ['statusDistribution'],
    queryFn: analyticsApi.getStatusDistribution,
  });
};

export const useLeadsPerDay = (days = 90) => {
  return useQuery({
    queryKey: ['leadsPerDay', days],
    queryFn: () => analyticsApi.getLeadsPerDay(days),
  });
};
