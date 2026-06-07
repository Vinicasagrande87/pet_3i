/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.createTable('avaliacoes', (table) => {
    table.increments('id').primary();
    table.integer('usuario_id').unsigned().notNullable()
      .references('id').inTable('usuarios').onDelete('CASCADE');
    table.integer('produto_id').unsigned().notNullable()
      .references('id').inTable('produtos').onDelete('CASCADE');
    table.smallint('nota').notNullable()
      .checkBetween([1, 5], 'chk_avaliacoes_nota');
    table.text('comentario');
    table.timestamp('criado_em').notNullable().defaultTo(knex.fn.now());

    table.unique(['usuario_id', 'produto_id'], { indexName: 'uq_avaliacoes_usuario_produto' });
    table.index(['produto_id'], 'idx_avaliacoes_produto_id');
    table.index(['usuario_id'], 'idx_avaliacoes_usuario_id');
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.dropTableIfExists('avaliacoes');
}