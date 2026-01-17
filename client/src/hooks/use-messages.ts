import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type CreateMessageRequest } from "@shared/routes";

export function useMessage(publicId: string) {
  return useQuery({
    queryKey: [api.messages.get.path, publicId],
    queryFn: async () => {
      const url = buildUrl(api.messages.get.path, { publicId });
      const res = await fetch(url);
      
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch message");
      
      return api.messages.get.responses[200].parse(await res.json());
    },
    enabled: !!publicId,
  });
}

export function useCreateMessage() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: CreateMessageRequest) => {
      const res = await fetch(api.messages.create.path, {
        method: api.messages.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.messages.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create message");
      }

      return api.messages.create.responses[201].parse(await res.json());
    },
    // No invalidation needed as we don't have a list view
  });
}
