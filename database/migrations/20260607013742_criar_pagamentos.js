/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.raw(`
    CREATE TYPE metodo_pagamento AS ENUM (
      'pix', 'cartao_credito', 'cartao_debito', 'boleto'
    )
  `);

  await knex.raw(`
    CREATE TYPE status_pagamento AS ENUM (
      'pendente', 'aprovado', 'recusado', 'estornado'
    )
  `);

  await knex.schema.createTable('pagamentos', (table) => {
    table.increments('id').primary();
    table.integer('pedido_id').unsigned().notNullable()
      .references('id').inTable('pedidos').onDelete('RESTRICT');
    table.specificType('metodo', 'metodo_pagamento').notNullable();
    table.specificType('status', 'status_pagamento').notNullable().defaultTo('pendente');
    table.decimal('valor', 10, 2).notNullable().checkPositive();
    table.timestamp('criado_em').notNullable().defaultTo(knex.fn.now());

    table.index(['pedido_id'], 'idx_pagamentos_pedido_id');
    table.index(['status'], 'idx_pagamentos_status');
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.dropTableIfExists('pagamentos');
  await knex.raw('DROP TYPE IF EXISTS status_pagamento');
  await knex.raw('DROP TYPE IF EXISTS metodo_pagamento');
}