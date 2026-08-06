using BooksTechnicalTest.WebAPI.Models;
using System.Net;
using System.Text;
using System.Text.Json;

namespace BooksTechnicalTest.WebAPI.Services
{
    public class BookService : IBookService
    {
        private readonly HttpClient _httpClient;
        private static readonly JsonSerializerOptions _jsonOptions = new JsonSerializerOptions
        {
            PropertyNameCaseInsensitive = true
        };

        public BookService(IHttpClientFactory httpClientFactory)
        {
            _httpClient = httpClientFactory.CreateClient("FakeApi");
        }

        public async Task<(IEnumerable<Book>? Data, int StatusCode)> GetAllAsync()
        {
            var response = await _httpClient.GetAsync("Books");
            var statusCode = (int)response.StatusCode;

            if (!response.IsSuccessStatusCode)
                return (null, statusCode);

            var content = await response.Content.ReadAsStringAsync();
            var books = JsonSerializer.Deserialize<IEnumerable<Book>>(content, _jsonOptions);
            return (books, statusCode);
        }

        public async Task<(Book? Data, int StatusCode)> GetByIdAsync(int id)
        {
            var response = await _httpClient.GetAsync($"Books/{id}");
            var statusCode = (int)response.StatusCode;

            if (!response.IsSuccessStatusCode)
                return (null, statusCode);

            var content = await response.Content.ReadAsStringAsync();
            var book = JsonSerializer.Deserialize<Book>(content, _jsonOptions);
            return (book, statusCode);
        }

        public async Task<(Book? Data, int StatusCode)> CreateAsync(Book book)
        {
            var json = JsonSerializer.Serialize(book);
            var requestContent = new StringContent(json, Encoding.UTF8, "application/json");

            var response = await _httpClient.PostAsync("Books", requestContent);
            var statusCode = (int)response.StatusCode;

            if (!response.IsSuccessStatusCode)
                return (null, statusCode);

            var responseContent = await response.Content.ReadAsStringAsync();
            var created = JsonSerializer.Deserialize<Book>(responseContent, _jsonOptions);
            return (created, statusCode);
        }

        public async Task<(Book? Data, int StatusCode)> UpdateAsync(int id, Book book)
        {
            var json = JsonSerializer.Serialize(book);
            var requestContent = new StringContent(json, Encoding.UTF8, "application/json");

            var response = await _httpClient.PutAsync($"Books/{id}", requestContent);
            var statusCode = (int)response.StatusCode;

            if (!response.IsSuccessStatusCode)
                return (null, statusCode);

            var responseContent = await response.Content.ReadAsStringAsync();
            var updated = JsonSerializer.Deserialize<Book>(responseContent, _jsonOptions);
            return (updated, statusCode);
        }

        public async Task<int> DeleteAsync(int id)
        {
            var response = await _httpClient.DeleteAsync($"Books/{id}");
            return (int)response.StatusCode;
        }
    }
}
