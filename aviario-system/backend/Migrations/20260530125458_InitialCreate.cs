using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CriatorioSergipe.Api.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Aves",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Anilha = table.Column<string>(type: "TEXT", maxLength: 50, nullable: false),
                    Nome = table.Column<string>(type: "TEXT", maxLength: 120, nullable: false),
                    Especie = table.Column<string>(type: "TEXT", maxLength: 120, nullable: false),
                    Sexo = table.Column<string>(type: "TEXT", maxLength: 20, nullable: false),
                    DataNascimento = table.Column<DateTime>(type: "TEXT", nullable: false),
                    PaiId = table.Column<int>(type: "INTEGER", nullable: true),
                    MaeId = table.Column<int>(type: "INTEGER", nullable: true),
                    Observacoes = table.Column<string>(type: "TEXT", maxLength: 1000, nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false, defaultValueSql: "CURRENT_TIMESTAMP")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Aves", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Aves_Aves_MaeId",
                        column: x => x.MaeId,
                        principalTable: "Aves",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Aves_Aves_PaiId",
                        column: x => x.PaiId,
                        principalTable: "Aves",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Aves_MaeId",
                table: "Aves",
                column: "MaeId");

            migrationBuilder.CreateIndex(
                name: "IX_Aves_PaiId",
                table: "Aves",
                column: "PaiId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Aves");
        }
    }
}
