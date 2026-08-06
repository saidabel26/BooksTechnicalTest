using BooksTechnicalTest.WebAPI.Models;
using BooksTechnicalTest.WebAPI.Services;
using Microsoft.AspNetCore.Mvc;

namespace BooksTechnicalTest.WebAPI.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    public class BooksController : ControllerBase
    {
        private readonly IBookService _bookService;

        public BooksController(IBookService bookService)
        {
            _bookService = bookService;
        }

        // GET /api/v1/Books
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var (data, statusCode) = await _bookService.GetAllAsync();

            if (data == null)
                return StatusCode(statusCode);

            return StatusCode(statusCode, data);
        }

        // GET /api/v1/Books/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var (data, statusCode) = await _bookService.GetByIdAsync(id);

            if (data == null)
                return StatusCode(statusCode);

            return StatusCode(statusCode, data);
        }

        // POST /api/v1/Books
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Book book)
        {
            var (data, statusCode) = await _bookService.CreateAsync(book);

            if (data == null)
                return StatusCode(statusCode);

            return StatusCode(statusCode, data);
        }

        // PUT /api/v1/Books/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Book book)
        {
            var (data, statusCode) = await _bookService.UpdateAsync(id, book);

            if (data == null)
                return StatusCode(statusCode);

            return StatusCode(statusCode, data);
        }

        // DELETE /api/v1/Books/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var statusCode = await _bookService.DeleteAsync(id);
            return StatusCode(statusCode);
        }
    }
}
