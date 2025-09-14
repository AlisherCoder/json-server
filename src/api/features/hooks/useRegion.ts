import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as Regions from '../service/region';

export const useRegion = () => {
  const queryClient = useQueryClient();

  const getRegion = useQuery({
    queryKey: ['region'],
    queryFn: Regions.getRegions,
  });

  const createRegion = useMutation({
    mutationFn: Regions.createRegion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['region'] });
    },
  });

  const deleteRegion = useMutation({
    mutationFn: Regions.deleteRegion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['region'] });
    },
  });

  const updateRegion = useMutation({
    mutationFn: Regions.updateRegion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['region'] });
    },
  });

  return { getRegion, createRegion, deleteRegion, updateRegion };
};
