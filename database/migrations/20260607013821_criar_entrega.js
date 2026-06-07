/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.raw(`
    CREATE TYPE status_entrega AS ENUM (
      'aguardando', 'preparando', 'coletado',
      'em_transito', 'saiu_para_entrega', 'entregue', 'devolvido'
    )
  `);

  await knex.schema.createTable('entrega', (table) => {
    table.increments('id').primary();
    table.integer('pedido_id').unsigned().notNullable().unique()
      .references('id').inTable('pedidos').onDelete('RESTRICT');
    table.integer('endereco_id').unsigned().notNullable()
      .references('id').inTable('enderecos').onDelete('RESTRICT');
    table.specificType('status', 'status_entrega').notNullable().defaultTo('aguardando');
    table.string('rastreio', 100);
    table.date('prazo_estimado');
    table.timestamp('atualizado_em');

    table.index(['status'], 'idx_entrega_status');
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.dropTableIfExists('entrega');
  await knex.raw('DROP TYPE IF EXISTS status_entrega');
}