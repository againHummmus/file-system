import { createClient } from 'next-sanity'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_ID, 
  dataset: 'production',
  apiVersion: '2026-01-28',
  useCdn: false, 
  token: process.env.NEXT_PUBLIC_SANITY_TOKEN,
})