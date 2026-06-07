/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.createTable('usuarios', (table) => {
    table.increments('id').primary();
    table.string('nome', 150).notNullable();
    table.string('telefone', 20);
    table.string('email', 100).notNullable().unique();
    table.string('cpf', 11).notNullable().unique();
    table.string('senha_hash', 255).notNullable();
    table.boolean('ativo').notNullable().defaultTo(true);
    table.timestamp('criado_em').notNullable().defaultTo(knex.fn.now());

    table.index(['email'], 'idx_usuarios_email');
    table.index(['cpf'], 'idx_usuarios_cpf');
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.dropTableIfExists('usuarios');
}
