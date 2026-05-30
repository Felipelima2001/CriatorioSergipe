using CriatorioSergipe.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace CriatorioSergipe.Api.Data;

public class AviarioDbContext : DbContext
{
    public AviarioDbContext(DbContextOptions<AviarioDbContext> options)
        : base(options)
    {
    }

    public DbSet<Ave> Aves { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Ave>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.Property(x => x.Anilha).IsRequired().HasMaxLength(50);
            entity.Property(x => x.Nome).IsRequired().HasMaxLength(120);
            entity.Property(x => x.Especie).IsRequired().HasMaxLength(120);
            entity.Property(x => x.Sexo).IsRequired().HasMaxLength(20);
            entity.Property(x => x.DataNascimento).IsRequired();
            entity.Property(x => x.Observacoes).HasMaxLength(1000);
            entity.Property(x => x.CreatedAt).HasDefaultValueSql("CURRENT_TIMESTAMP");

            entity.HasOne(x => x.Pai)
                .WithMany(x => x!.FilhosComoPai)
                .HasForeignKey(x => x.PaiId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(x => x.Mae)
                .WithMany(x => x!.FilhosComoMae)
                .HasForeignKey(x => x.MaeId)
                .OnDelete(DeleteBehavior.Restrict);
        });
    }
}
