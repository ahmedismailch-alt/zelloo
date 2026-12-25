export type SocialProofEntry = {
  name: string
  city: string
  quote?: string
}

// Add an entry only with the restaurant's written consent. While the list is empty, the section stays hidden.
export const socialProof: SocialProofEntry[] = []
