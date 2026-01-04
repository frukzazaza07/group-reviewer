import * as bcrypt from 'bcrypt';
import { DateTime, DurationLike, Duration } from 'luxon';
const SALT_ROUNDS = 12; // 10–14 ดี

export async function hashPlaintext(plaintext: string, salt?: number): Promise<string> {
    return bcrypt.hash(plaintext, salt || SALT_ROUNDS);
}

export async function verifyHashtext(
    hashText: string,
    plaintext: string,
): Promise<boolean> {
    return bcrypt.compare(plaintext, hashText);
}

export function plusDateTime(duration: DurationLike): DateTime {
    if (!duration || (typeof duration !== 'object' && typeof duration !== 'string' && typeof duration !== 'number')) {
        throw new Error('Parameter duration mismatch: Must be an object, string, or number');
    }

    try {
        const d = Duration.fromDurationLike(duration);

        if (!d.isValid) {
            throw new Error(`Invalid duration: ${d.invalidReason}`);
        }

        return DateTime.now().plus(d);
    } catch (error) {
        throw new Error('Parameter duration mismatch');
    }
}

export function minusDateTime(duration: DurationLike): DateTime {
    if (!duration || (typeof duration !== 'object' && typeof duration !== 'string' && typeof duration !== 'number')) {
        throw new Error('Parameter duration mismatch: Must be an object, string, or number');
    }

    try {
        const d = Duration.fromDurationLike(duration);

        if (!d.isValid) {
            throw new Error(`Invalid duration: ${d.invalidReason}`);
        }

        return DateTime.now().minus(duration);
    } catch (error) {
        throw new Error('Parameter duration mismatch');
    }
}