import { PartialType } from '@nestjs/swagger';
import { SignInDto } from './sign-in.dto';

export class SignUpDto extends PartialType(SignInDto) {}
