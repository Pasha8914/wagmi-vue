import { type VueQueryPluginOptions } from "@tanstack/vue-query";

export const vueQueryOptions: VueQueryPluginOptions = {
    queryClientConfig: {
        defaultOptions: {
            queries: {
                gcTime: 1_000 * 60 * 60 * 24, // 24 hours
                networkMode: "offlineFirst",
                refetchOnWindowFocus: false,
                retry: 0,
            },
            mutations: { networkMode: "offlineFirst" },
        },
    },
};
