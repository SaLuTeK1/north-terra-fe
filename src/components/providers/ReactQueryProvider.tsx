'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactNode, useState } from 'react'

interface ReactQueryProviderProps {
        children: ReactNode
}

const ReactQueryProvider = ({ children }: ReactQueryProviderProps) => {
        const [queryClient] = useState(
                () =>
                        new QueryClient({
                                defaultOptions: {
                                        queries: {
                                                refetchOnWindowFocus: false,
                                                staleTime: 1000 * 60 * 5,
                                                gcTime: 1000 * 60 * 30
                                        }
                                }
                        })
        )

        return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}

export { ReactQueryProvider }
