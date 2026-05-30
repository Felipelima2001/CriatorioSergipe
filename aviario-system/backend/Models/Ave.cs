using System.ComponentModel.DataAnnotations.Schema;

namespace CriatorioSergipe.Api.Models;

public class Ave
{
    public int Id { get; set; }
    public string Anilha { get; set; } = string.Empty;
    public string Nome { get; set; } = string.Empty;
    public string Especie { get; set; } = string.Empty;
    public string Sexo { get; set; } = string.Empty;
    public DateTime DataNascimento { get; set; }
    public int? PaiId { get; set; }
    public int? MaeId { get; set; }
    public string Observacoes { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }

    [ForeignKey("PaiId")]
    public Ave? Pai { get; set; }

    [ForeignKey("MaeId")]
    public Ave? Mae { get; set; }

    public List<Ave>? FilhosComoPai { get; set; }
    public List<Ave>? FilhosComoMae { get; set; }
}
