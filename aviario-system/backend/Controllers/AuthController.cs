using CriatorioSergipe.Api.DTOs;
using CriatorioSergipe.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace CriatorioSergipe.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("login")]
    public ActionResult<AuthResponseDto> Login([FromBody] AuthRequestDto request)
    {
        try
        {
            var response = _authService.Authenticate(request);
            return Ok(response);
        }
        catch (UnauthorizedAccessException)
        {
            return Unauthorized(new { message = "Usuário ou senha incorretos." });
        }
    }
}
