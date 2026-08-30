import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('animales')
export class Animal {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 100 })
  nombre!: string;

  @Column({ type: 'varchar', length: 100 })
  especie!: string;

  @Column({ type: 'varchar', length: 100, nullable: true }) // Raza puede ser opcional
  raza!: string;

  @Column({ type: 'int' })
  edad!: number;

  @Column({ type: 'float' })
  peso!: number;
}