using CriatorioSergipe.Api.Data;
using CriatorioSergipe.Api.Extensions;
using CriatorioSergipe.Api.Repositories;
using CriatorioSergipe.Api.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Porta da API
builder.WebHost.UseUrls("http://localhost:5000");

// Controllers
builder.Services.AddControllers();

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Banco SQLite
builder.Services.AddDbContext<AviarioDbContext>(options =>
    options.UseSqlite(
        builder.Configuration.GetConnectionString("DefaultConnection")
    ));

// Repositories
builder.Services.AddScoped<IAveRepository, AveRepository>();

// Services
builder.Services.AddScoped<IAveService, AveService>();
builder.Services.AddScoped<IAuthService, AuthService>();

// JWT
builder.Services.ConfigureJwt(builder.Configuration);

builder.Services.AddAuthorization();

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("FrontendPolicy", policy =>
    {
        policy
            .AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader();
    });
});

var app = builder.Build();

// MOSTRAR ERROS DETALHADOS
app.UseDeveloperExceptionPage();

// Aplicar migrations
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<AviarioDbContext>();
    context.Database.Migrate();
}

// Swagger sempre habilitado
app.UseSwagger();

app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Criatório Sergipe API V1");
    c.RoutePrefix = string.Empty;
});

app.UseRouting();

app.UseCors("FrontendPolicy");

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();