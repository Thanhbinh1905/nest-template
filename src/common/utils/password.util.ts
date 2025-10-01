
import * as bcrypt from 'bcrypt';
import { APP_CONSTANTS } from '../constants/app.constant';

export async function hashPassword(password:string): Promise<string> {
    const saltRounds = APP_CONSTANTS.BCRYPT.SALT_ROUNDS;
    return await bcrypt.hash(password, saltRounds);
}

export async function comparePassword(password: string, hash: string): Promise<boolean>{
    return await bcrypt.compare(password, hash);
}