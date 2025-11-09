import { QueryClient } from "@tanstack/react-query";

const defaultOptions = {
  query: {
    // retry: boolean // 
    // retryDelay
    // staleTime
    // cacheTime
    // refetchOnWindowFocus
    // refetchOnReconnect
    // refetchInterval
    // enabled
    // onSuccess
    // onError
    // onSettled
  }
}
const queryCache = {}
const mutationCache = {}

const queryClient = new QueryClient({
  // defaultOptions,
  // queryCache,
  // mutationCache
})

export default queryClient;