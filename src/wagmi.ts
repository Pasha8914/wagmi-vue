import {createConfig, http} from '@wagmi/vue'
import { mainnet, sepolia } from '@wagmi/vue/chains'

import {
    injected,
    walletConnect,
} from '@wagmi/vue/connectors'

// 983bf7efbc12ef7eeac5ac1378f164d6

export const config = createConfig({
    chains: [mainnet, sepolia],
    connectors: [
        injected(),
        walletConnect({
            projectId: '983bf7efbc12ef7eeac5ac1378f164d6',
            showQrModal: true,
        }),
    ],
    transports: {
        [mainnet.id]: http(),
        [sepolia.id]: http(),
    },
})
