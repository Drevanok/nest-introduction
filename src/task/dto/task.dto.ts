import { IsBoolean, IsNotEmpty, IsString } from "class-validator";

export class TaskDTO{
    
    @IsNotEmpty()
    @IsString()
    description: string;

    @IsNotEmpty()
    @IsBoolean()
    isDone: boolean;
}

