import * as bcrypt from 'bcrypt';
const SALT_ROUNDS = 12; // 10–14 ดี

export async function hashPlaintext(plaintext: string): Promise<string> {
    return bcrypt.hash(plaintext, SALT_ROUNDS);
}

export async function verifyHashtext(
    hashText: string,
    plaintext: string,
): Promise<boolean> {
    return bcrypt.compare(plaintext, hashText);
}