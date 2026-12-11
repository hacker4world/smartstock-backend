import { MigrationInterface, QueryRunner } from "typeorm";

/**
 * Deleting a supplier must no longer delete its imports. The import is kept
 * and simply loses its supplier reference (`supplierId` becomes NULL).
 */
export class MakeImportSupplierNullable1797100000000
  implements MigrationInterface
{
  name = "MakeImportSupplierNullable1797100000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`imports\` DROP FOREIGN KEY \`FK_4146fee4c5ab163be5aa85f824a\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`imports\` MODIFY \`supplierId\` int NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`imports\` ADD CONSTRAINT \`FK_4146fee4c5ab163be5aa85f824a\` FOREIGN KEY (\`supplierId\`) REFERENCES \`suppliers\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`imports\` DROP FOREIGN KEY \`FK_4146fee4c5ab163be5aa85f824a\``,
    );
    // Restoring a NOT NULL supplier requires dropping the orphaned imports
    // created by this migration; there is no supplier to assign them to.
    await queryRunner.query(
      `DELETE FROM \`imports\` WHERE \`supplierId\` IS NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`imports\` MODIFY \`supplierId\` int NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`imports\` ADD CONSTRAINT \`FK_4146fee4c5ab163be5aa85f824a\` FOREIGN KEY (\`supplierId\`) REFERENCES \`suppliers\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }
}
