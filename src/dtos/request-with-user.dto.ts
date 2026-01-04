import { Request } from 'express';
import { AuthResponseDto } from 'src/frontoffice/auth/dto/auth.dto';

export interface RequestWithAuthDto extends Request {
  user: AuthResponseDto;
}
