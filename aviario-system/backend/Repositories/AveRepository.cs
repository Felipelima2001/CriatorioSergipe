using CriatorioSergipe.Api.Data;
using CriatorioSergipe.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace CriatorioSergipe.Api.Repositories;

public class AveRepository : IAveRepository
{
    private readonly AviarioDbContext _context;

    public AveRepository(AviarioDbContext context)
    {
        _context = context;
    }

    public async Task<Ave> AddAsync(Ave ave)
    {
        _context.Aves.Add(ave);
        await _context.SaveChangesAsync();
        return ave;
    }

    public async Task DeleteAsync(Ave ave)
    {
        _context.Aves.Remove(ave);
        await _context.SaveChangesAsync();
    }

    public async Task<List<Ave>> GetAllAsync()
    {
        return await _context.Aves
            .Include(x => x.Pai)
            .Include(x => x.Mae)
            .OrderByDescending(x => x.CreatedAt)
            .ToListAsync();
    }

    public async Task<Ave?> GetByIdAsync(int id)
    {
        return await _context.Aves
            .Include(x => x.Pai)
            .Include(x => x.Mae)
            .Include(x => x.FilhosComoPai)
            .Include(x => x.FilhosComoMae)
            .FirstOrDefaultAsync(x => x.Id == id);
    }

    public async Task<List<Ave>> SearchAsync(string? term)
    {
        IQueryable<Ave> query = _context.Aves;
        if (!string.IsNullOrWhiteSpace(term))
        {
            query = query.Where(x => x.Nome.Contains(term) || x.Anilha.Contains(term) || x.Especie.Contains(term));
        }

        return await query
            .Include(x => x.Pai)
            .Include(x => x.Mae)
            .OrderByDescending(x => x.CreatedAt)
            .ToListAsync();
    }

    public async Task<List<Ave>> GetLatestAsync(int count = 5)
    {
        return await _context.Aves
            .OrderByDescending(x => x.CreatedAt)
            .Take(count)
            .ToListAsync();
    }

    public async Task<Dictionary<string, int>> GetCountsAsync()
    {
        var total = await _context.Aves.CountAsync();
        var machos = await _context.Aves.CountAsync(x => x.Sexo == "Macho");
        var femeas = await _context.Aves.CountAsync(x => x.Sexo == "Fêmea" || x.Sexo == "Femea");

        return new Dictionary<string, int>
        {
            { "total", total },
            { "machos", machos },
            { "femeas", femeas }
        };
    }

    public async Task<Ave?> GetGenealogyRootAsync(int id)
    {
        return await _context.Aves
            .Include(x => x.Pai)
            .Include(x => x.Mae)
            .Include(x => x.FilhosComoPai)
            .Include(x => x.FilhosComoMae)
            .FirstOrDefaultAsync(x => x.Id == id);
    }

    public async Task<Ave> UpdateAsync(Ave ave)
    {
        _context.Aves.Update(ave);
        await _context.SaveChangesAsync();
        return ave;
    }
}
