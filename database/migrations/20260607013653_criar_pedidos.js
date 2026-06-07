/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  // ENUMs nativos só existem no PostgreSQL.
  // Para MySQL, remova o raw e use string() com checkIn().
  await knex.raw(`
    CREATE TYPE status_pedido AS ENUM (
      'pendente', 'confirmado', 'enviado', 'entregue', 'cancelado'
    )
  `);

  await knex.schema.createTable('pedidos', (table) => {
    table.increments('id').primary();
    table.integer('usuario_id').unsigned().notNullable()
      .references('id').inTable('usuarios').onDelete('RESTRICT');
    table.integer('endereco_id').unsigned().notNullable()
      .references('id').inTable('enderecos').onDelete('RESTRICT');
    table.decimal('total', 10, 2).notNullable().checkPositive();
    table.specificType('status', 'status_pedido').notNullable().defaultTo('pendente');
    table.timestamp('criado_em').notNullable().defaultTo(knex.fn.now());
    table.timestamp('atualizado_em');

    table.index(['usuario_id'], 'idx_pedidos_usuario_id');
    table.index(['status'], 'idx_pedidos_status');
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.dropTableIfExists('pedidos');
  await knex.raw('DROP TYPE IF EXISTS status_pedido');
}