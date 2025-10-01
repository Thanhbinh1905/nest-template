import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDTO, UpdateUserDTO, UserResponseDTO } from 'src/dtos/user.dto';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>
    ) {}

    async CreateUser(input: CreateUserDTO): Promise<User> {
        const user = this.userRepository.create(input);
        await this.userRepository.save(user);
        return user;
    }

    async FindByID(id: string): Promise< User | null > {
        return this.userRepository.findOneBy({ id });
    }

    async FindByEmail(email: string): Promise<User | null> {
        return this.userRepository.findOneBy({ email });
    }

    async FindAll(page: number, limit: number): Promise<User[]> {
        const skip = (page - 1) * limit;
        return this.userRepository.find({
            skip,
            take: limit,
            order: { createdAt: 'DESC'}
        });
    }

    async Update(id: string, input: UpdateUserDTO): Promise<User | null> {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) return null;
        Object.assign(user, input);
        await this.userRepository.save(user);
        return user;
    }
}
