using System.Net.Http.Json;
using StretcherServiceApp.Models;

namespace StretcherServiceApp.Services
{
    public class TransportService
    {
        private readonly HttpClient _http;

        public TransportService(HttpClient http)
        {
            _http = http;
            _http.BaseAddress = new Uri("http://localhost:5216/"); // Your API URL
        }

        public async Task<List<TransportRecord>> GetAllAsync()
        {
            return await _http.GetFromJsonAsync<List<TransportRecord>>("api/transport");
        }

        public async Task<TransportRecord?> GetByIdAsync(int id)
        {
            return await _http.GetFromJsonAsync<TransportRecord>($"api/transport/{id}");
        }

        public async Task<TransportRecord?> CreateAsync(TransportRecord record)
        {
            var response = await _http.PostAsJsonAsync("api/transport", record);

            if (!response.IsSuccessStatusCode)
            {
                Console.WriteLine("POST ERROR: " + await response.Content.ReadAsStringAsync());
                return null;
            }

            return await response.Content.ReadFromJsonAsync<TransportRecord>();
        }

        public async Task<bool> UpdateAsync(int id, TransportRecord record)
        {
            var response = await _http.PutAsJsonAsync($"api/transport/{id}", record);
            return response.IsSuccessStatusCode;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var response = await _http.DeleteAsync($"api/transport/{id}");
            return response.IsSuccessStatusCode;
        }
    }
}
