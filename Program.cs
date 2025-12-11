using StretcherServiceApp.Components;
using StretcherServiceApp.Services;

var builder = WebApplication.CreateBuilder(args);

// Register API HttpClient
builder.Services.AddHttpClient<TransportService>(client =>
{
    client.BaseAddress = new Uri("http://localhost:5216/");
});

// Add Razor Components with Interactive Server mode
builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents();

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error", createScopeForErrors: true);
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseAntiforgery();

app.MapStaticAssets();
app.MapRazorComponents<App>()
    .AddInteractiveServerRenderMode();

app.Run();
