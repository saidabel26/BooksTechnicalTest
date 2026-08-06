using BooksTechnicalTest.WebAPI.Models;

namespace BooksTechnicalTest.WebAPI.Services
{
    public interface IBookService
    {
        Task<(IEnumerable<Book>? Data, int StatusCode)> GetAllAsync();
        Task<(Book? Data, int StatusCode)> GetByIdAsync(int id);
        Task<(Book? Data, int StatusCode)> CreateAsync(Book book);
        Task<(Book? Data, int StatusCode)> UpdateAsync(int id, Book book);
        Task<int> DeleteAsync(int id);
    }
}
