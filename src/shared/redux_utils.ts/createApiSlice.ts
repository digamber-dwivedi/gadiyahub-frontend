import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

interface CreateApiSliceParams {
  reducerPath: string
  baseUrl: string
  endpoints: (builder: any) => any
  tagTypes?: string[]
}

export const createApiSlice = ({
  reducerPath,
  baseUrl,
  endpoints,
  tagTypes = [],
}: CreateApiSliceParams) => {
  return createApi({
    reducerPath,
    baseQuery: fetchBaseQuery({ baseUrl }),
    tagTypes,
    endpoints,
  })
}
