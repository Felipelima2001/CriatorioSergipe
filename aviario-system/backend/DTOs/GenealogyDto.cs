namespace CriatorioSergipe.Api.DTOs;

public class GenealogyDto
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public string Anilha { get; set; } = string.Empty;
    public string Sexo { get; set; } = string.Empty;
    public List<GenealogyDto> Children { get; set; } = new();
}
