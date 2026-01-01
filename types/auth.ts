export type HashFunction = (password: string) => Promise<string>;
export type CompareFunction = (password: string, hashedPassword: string) => Promise<boolean>;