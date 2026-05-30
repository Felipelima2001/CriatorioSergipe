using CriatorioSergipe.Api.DTOs;

namespace CriatorioSergipe.Api.Services;

public interface IAveService
{
    Task<List<AveDto>> GetAllAsync(string? searchTerm = null);
    Task<AveDto?> GetByIdAsync(int id);
    Task<AveDto> CreateAsync(AveDto dto);
    Task<AveDto?> UpdateAsync(int id, AveDto dto);
    Task<bool> DeleteAsync(int id);
    Task<List<AveDto>> GetLatestAsync();
    Task<Dictionary<string, int>> GetCountsAsync();
    Task<GenealogyDto?> GetGenealogyAsync(int id);
}
