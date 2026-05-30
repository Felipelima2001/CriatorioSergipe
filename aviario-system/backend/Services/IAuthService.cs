using CriatorioSergipe.Api.DTOs;

namespace CriatorioSergipe.Api.Services;

public interface IAuthService
{
    AuthResponseDto Authenticate(AuthRequestDto request);
}
