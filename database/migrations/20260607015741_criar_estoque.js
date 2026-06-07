/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.createTable('estoque', (table) => {
    table.increments('id').primary();
    table.integer('produto_id').unsigned().notNullable().unique()
      .references('id').inTable('produtos').onDelete('CASCADE');
    table.integer('quantidade').notNullable().defaultTo(0)
      .checkNonNegative('chk_estoque_quantidade');
    table.integer('reservado').notNullable().defaultTo(0)
      .checkNonNegative('chk_estoque_reservado');
    table.timestamp('atualizado_em');

    table.index(['produto_id'], 'idx_estoque_produto_id');
  });

  // Garante que quantidade disponível nunca seja negativa (quantidade >= reservado)
  await knex.raw(`
    ALTER TABLE estoque
    ADD CONSTRAINT chk_estoque_disponivel CHECK (quantidade >= reservado)
  `);
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.dropTableIfExists('estoque');
}