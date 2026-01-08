import { Optional } from "@nestjs/common";
import { IsNotEmpty, IsNumber, IsString, Length, Min } from "class-validator";


export class CreateGuitarDto {
  @IsString()
  @IsNotEmpty()
  name: string;
  @IsString()
  @IsNotEmpty()
  @Optional()
  description?: string;
  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  price: number;
  @IsString()
  @IsNotEmpty() 
  @Length(3,120)
  image: string;
}
