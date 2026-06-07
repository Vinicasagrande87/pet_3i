/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.createTable('enderecos', (table) => {
    table.increments('id').primary();
    table.integer('usuario_id').unsigned().notNullable()
      .references('id').inTable('usuarios').onDelete('CASCADE');
    table.string('rua', 255).notNullable();
    table.string('numero', 20).notNullable();
    table.string('complemento', 100);
    table.string('bairro', 100).notNullable();
    table.string('cidade', 100).notNullable();
    table.string('estado', 2).notNullable();
    table.string('cep', 10).notNullable();
    table.boolean('principal').notNullable().defaultTo(false);

    table.index(['usuario_id'], 'idx_enderecos_usuario_id');
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.dropTableIfExists('enderecos');
}