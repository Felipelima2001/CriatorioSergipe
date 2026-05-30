using CriatorioSergipe.Api.DTOs;
using CriatorioSergipe.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CriatorioSergipe.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class AvesController : ControllerBase
{
    private readonly IAveService _aveService;

    public AvesController(IAveService aveService)
    {
        _aveService = aveService;
    }

    [HttpGet]
    public async Task<ActionResult<List<AveDto>>> Get([FromQuery] string? search)
    {
        return Ok(await _aveService.GetAllAsync(search));
    }

    [HttpGet("counts")]
    public async Task<ActionResult<Dictionary<string, int>>> GetCounts()
    {
        return Ok(await _aveService.GetCountsAsync());
    }

    [HttpGet("latest")]
    public async Task<ActionResult<List<AveDto>>> GetLatest()
    {
        return Ok(await _aveService.GetLatestAsync());
    }

    [HttpGet("genealogia/{id}")]
    public async Task<ActionResult<GenealogyDto>> GetGenealogy(int id)
    {
        var result = await _aveService.GetGenealogyAsync(id);
        if (result == null) return NotFound(new { message = "Ave não encontrada." });
        return Ok(result);
    }

    [HttpPost]
    public async Task<ActionResult<AveDto>> Create([FromBody] AveDto dto)
    {
        var created = await _aveService.CreateAsync(dto);
        return CreatedAtAction(nameof(Get), new { id = created.Id }, created);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<AveDto>> Update(int id, [FromBody] AveDto dto)
    {
        var updated = await _aveService.UpdateAsync(id, dto);
        if (updated == null) return NotFound(new { message = "Ave não encontrada." });
        return Ok(updated);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _aveService.DeleteAsync(id);
        if (!deleted) return NotFound(new { message = "Ave não encontrada." });
        return NoContent();
    }
}
