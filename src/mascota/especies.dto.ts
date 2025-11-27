import { IsString } from 'class-validator';

export class especiesDto {
  @IsString()
  username: string;

  @IsString()
  password: string;
}

export class mascotas {
    remove(id: string) {
      throw new Error('Method not implemented.');
    }
    update(id: string, updateUserDto: UpdateUserDto) {
      throw new Error('Method not implemented.');
    }
    findOne(id: string) {
      throw new Error('Method not implemented.');
    }
    findAll() {
      throw new Error('Method not implemented.');
    }
    create(createUserDto: CreateUserDto) {
      throw new Error('Method not implemented.');
    }
    @IsString()
    username: string;
  
    @IsString()
    password: string;
  }
  
  export class nombre {
    @IsString()
    username: string;
  
    @IsString()
    password: string;
  }
  
  export class color {
    @IsString()
    username: string;
  
    @IsString()
    password: string;
  }
  
  export class fecha_nacimiento {
    @IsString()
    username: string;
  
    @IsString()
    password: string;
  }
  

  export class peso_kg {
    @IsString()
    username: string;
  
    @IsString()
    password: string;
  }
  
  export class nombre_duenio {
    @IsString()
    username: string;
  
    @IsString()
    password: string;
  }
  
  export class telefono_duenio {
    @IsString()
    username: string;
  
    @IsString()
    password: string;
  }
  
  export class email_duenio {
    @IsString()
    username: string;
  
    @IsString()
    password: string;
  }
  
  export class estado {
    @IsString()
    username: string;
  
    @IsString()
    password: string;
  }