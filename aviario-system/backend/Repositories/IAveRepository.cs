using CriatorioSergipe.Api.Models;

namespace CriatorioSergipe.Api.Repositories;

public interface IAveRepository
{
    Task<List<Ave>> GetAllAsync();
    Task<Ave?> GetByIdAsync(int id);
    Task<List<Ave>> SearchAsync(string? term);
    Task<Ave> AddAsync(Ave ave);
    Task<Ave> UpdateAsync(Ave ave);
    Task DeleteAsync(Ave ave);
    Task<List<Ave>> GetLatestAsync(int count = 5);
    Task<Dictionary<string, int>> GetCountsAsync();
    Task<Ave?> GetGenealogyRootAsync(int id);
}
