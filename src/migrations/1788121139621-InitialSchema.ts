import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1788121139621 implements MigrationInterface {
    name = 'InitialSchema1788121139621'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "animales" ("id" SERIAL NOT NULL, "nombre" character varying(100) NOT NULL, "especie" character varying(100) NOT NULL, "raza" character varying(100), "edad" integer NOT NULL, "peso" double precision NOT NULL, CONSTRAINT "PK_0a1d309aa314835f25a4f96ef3e" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "animales"`);
    }

}
