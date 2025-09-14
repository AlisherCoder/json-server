import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as Fruits from '../service/fruit';

export const useFruit = () => {
  const client = useQueryClient();

  const getFruit = useQuery({
    queryKey: ['fruit'],
    queryFn: Fruits.getFruit,
  });

  const createFruit = useMutation({
    mutationFn: Fruits.createFruit,
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['fruit'] });
    },
  });

  const deleteFruit = useMutation({
    mutationFn: Fruits.deleteFruit,
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['fruit'] });
    },
  });

  const updateFruit = useMutation({
    mutationFn: Fruits.updateFruit,
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['fruit'] });
    },
  });

  return { getFruit, createFruit, deleteFruit, updateFruit };
};
