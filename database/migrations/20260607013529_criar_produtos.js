/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.createTable('produtos', (table) => {
    table.increments('id').primary();
    table.string('nome', 150).notNullable();
    table.text('descricao');
    table.decimal('preco', 10, 2).notNullable().checkPositive();
    table.string('categoria', 100);
    table.string('sku', 100).notNullable().unique();
    table.boolean('ativo').notNullable().defaultTo(true);
    table.timestamp('criado_em').notNullable().defaultTo(knex.fn.now());

    table.index(['sku'], 'idx_produtos_sku');
    table.index(['categoria'], 'idx_produtos_categoria');
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.dropTableIfExists('produtos');
}