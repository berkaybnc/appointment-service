exports.up = function (knex) {
  return knex.schema.createTable("appointments", (table) => {
    table.uuid("id").primary();
    table.string("provider_id").notNullable();
    table.string("customer_id").notNullable();
    table.timestamp("start_time", { useTz: true }).notNullable();
    table.timestamp("end_time", { useTz: true }).notNullable();
    table.string("status").notNullable();
    table.text("notes");
    table.timestamps(true, true);
  });
};

exports.down = function (knex) {
  return knex.schema.dropTable("appointments");
};