/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.createTable('itens_pedido', (table) => {
    table.increments('id').primary();
    table.integer('pedido_id').unsigned().notNullable()
      .references('id').inTable('pedidos').onDelete('CASCADE');
    table.integer('produto_id').unsigned().notNullable()
      .references('id').inTable('produtos').onDelete('RESTRICT');
    table.integer('quantidade').notNullable().checkPositive();
    table.decimal('preco_unitario', 10, 2).notNullable().checkPositive();

    table.unique(['pedido_id', 'produto_id'], { indexName: 'uq_itens_pedido_produto' });
    table.index(['pedido_id'], 'idx_itens_pedido_pedido_id');
    table.index(['produto_id'], 'idx_itens_pedido_produto_id');
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.dropTableIfExists('itens_pedido');
}