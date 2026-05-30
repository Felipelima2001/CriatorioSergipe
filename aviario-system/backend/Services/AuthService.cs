using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using CriatorioSergipe.Api.DTOs;
using CriatorioSergipe.Api.Helpers;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

namespace CriatorioSergipe.Api.Services;

public class AuthService : IAuthService
{
    private readonly JwtSettings _jwtSettings;

    public AuthService(IConfiguration configuration)
    {
        _jwtSettings = configuration.GetSection("JwtSettings").Get<JwtSettings>() ?? new JwtSettings();
    }

    public AuthResponseDto Authenticate(AuthRequestDto request)
    {
        if (!ValidateUser(request))
        {
            throw new UnauthorizedAccessException("Usuário ou senha inválidos.");
        }

        var tokenHandler = new JwtSecurityTokenHandler();
        var key = Encoding.UTF8.GetBytes(_jwtSettings.Secret);
        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(new[]
            {
                new Claim(ClaimTypes.Name, request.Email),
                new Claim(ClaimTypes.Role, "Administrator")
            }),
            Expires = DateTime.UtcNow.AddMinutes(_jwtSettings.ExpirationMinutes),
            Issuer = _jwtSettings.Issuer,
            Audience = _jwtSettings.Audience,
            SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
        };

        var token = tokenHandler.CreateToken(tokenDescriptor);
        return new AuthResponseDto
        {
            Token = tokenHandler.WriteToken(token),
            UserName = request.Email,
            ExpiresAt = tokenDescriptor.Expires ?? DateTime.UtcNow.AddMinutes(_jwtSettings.ExpirationMinutes)
        };
    }

    private static bool ValidateUser(AuthRequestDto request)
    {
        return request.Email.Equals("admin@sergipe.local", StringComparison.OrdinalIgnoreCase)
               && request.Password == "Criatorio123!";
    }
}
