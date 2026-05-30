using CriatorioSergipe.Api.DTOs;
using CriatorioSergipe.Api.Models;
using CriatorioSergipe.Api.Repositories;

namespace CriatorioSergipe.Api.Services;

public class AveService : IAveService
{
    private readonly IAveRepository _repository;

    public AveService(IAveRepository repository)
    {
        _repository = repository;
    }

    public async Task<AveDto> CreateAsync(AveDto dto)
    {
        var ave = new Ave
        {
            Anilha = dto.Anilha,
            Nome = dto.Nome,
            Especie = dto.Especie,
            Sexo = dto.Sexo,
            DataNascimento = dto.DataNascimento,
            PaiId = dto.PaiId,
            MaeId = dto.MaeId,
            Observacoes = dto.Observacoes,
            CreatedAt = DateTime.UtcNow
        };

        var created = await _repository.AddAsync(ave);
        dto.Id = created.Id;
        return dto;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var ave = await _repository.GetByIdAsync(id);
        if (ave == null) return false;

        await _repository.DeleteAsync(ave);
        return true;
    }

    public async Task<List<AveDto>> GetAllAsync(string? searchTerm = null)
    {
        var aves = await _repository.SearchAsync(searchTerm);
        return aves.Select(MapToDto).ToList();
    }

    public async Task<AveDto?> GetByIdAsync(int id)
    {
        var ave = await _repository.GetByIdAsync(id);
        return ave == null ? null : MapToDto(ave);
    }

    public async Task<Dictionary<string, int>> GetCountsAsync()
    {
        return await _repository.GetCountsAsync();
    }

    public async Task<List<AveDto>> GetLatestAsync()
    {
        var latest = await _repository.GetLatestAsync();
        return latest.Select(MapToDto).ToList();
    }

    public async Task<GenealogyDto?> GetGenealogyAsync(int id)
    {
        var root = await _repository.GetGenealogyRootAsync(id);
        if (root == null) return null;

        return BuildGenealogy(root);
    }

    public async Task<AveDto?> UpdateAsync(int id, AveDto dto)
    {
        var existing = await _repository.GetByIdAsync(id);
        if (existing == null) return null;

        existing.Anilha = dto.Anilha;
        existing.Nome = dto.Nome;
        existing.Especie = dto.Especie;
        existing.Sexo = dto.Sexo;
        existing.DataNascimento = dto.DataNascimento;
        existing.PaiId = dto.PaiId;
        existing.MaeId = dto.MaeId;
        existing.Observacoes = dto.Observacoes;

        await _repository.UpdateAsync(existing);
        return MapToDto(existing);
    }

    private static AveDto MapToDto(Ave ave)
    {
        return new AveDto
        {
            Id = ave.Id,
            Anilha = ave.Anilha,
            Nome = ave.Nome,
            Especie = ave.Especie,
            Sexo = ave.Sexo,
            DataNascimento = ave.DataNascimento,
            PaiId = ave.PaiId,
            MaeId = ave.MaeId,
            Observacoes = ave.Observacoes
        };
    }

    private static GenealogyDto BuildGenealogy(Ave baseAve)
    {
        var node = new GenealogyDto
        {
            Id = baseAve.Id,
            Nome = baseAve.Nome,
            Anilha = baseAve.Anilha,
            Sexo = baseAve.Sexo
        };

        if (baseAve.Pai != null)
        {
            node.Children.Add(new GenealogyDto
            {
                Id = baseAve.Pai.Id,
                Nome = baseAve.Pai.Nome,
                Anilha = baseAve.Pai.Anilha,
                Sexo = baseAve.Pai.Sexo
            });
        }

        if (baseAve.Mae != null)
        {
            node.Children.Add(new GenealogyDto
            {
                Id = baseAve.Mae.Id,
                Nome = baseAve.Mae.Nome,
                Anilha = baseAve.Mae.Anilha,
                Sexo = baseAve.Mae.Sexo
            });
        }

        var filhos = new List<Ave>();
        if (baseAve.FilhosComoPai != null) filhos.AddRange(baseAve.FilhosComoPai);
        if (baseAve.FilhosComoMae != null) filhos.AddRange(baseAve.FilhosComoMae);

        foreach (var filho in filhos)
        {
            node.Children.Add(new GenealogyDto
            {
                Id = filho.Id,
                Nome = filho.Nome,
                Anilha = filho.Anilha,
                Sexo = filho.Sexo
            });
        }

        return node;
    }
}
