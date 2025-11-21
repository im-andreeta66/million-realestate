using Microsoft.AspNetCore.Mvc;
using Million.RealEstate.Api.Dtos;
using Million.RealEstate.Api.Services;

namespace Million.RealEstate.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PropertiesController : ControllerBase
    {
        private readonly IPropertyService _service;

        public PropertiesController(IPropertyService service)
        {
            _service = service;
        }
        

        [HttpGet]
        [ProducesResponseType(typeof(IReadOnlyList<PropertyDto>), StatusCodes.Status200OK)]
        public async Task<IActionResult> Get(
    [FromQuery] string? name,
    [FromQuery] string? address,
    [FromQuery] decimal? minPrice,
    [FromQuery] decimal? maxPrice,
    [FromQuery] int? page,
    [FromQuery] int? pageSize)
        {
            var result = await _service.SearchAsync(name, address, minPrice, maxPrice, page, pageSize);
            return Ok(result);
        }

        [HttpGet("{id}")]
        [ProducesResponseType(typeof(PropertyDto), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> GetById(string id)
        {
            var property = await _service.GetByIdAsync(id);
            if (property == null)
            {
                return NotFound();
            }

            return Ok(property);
        }
    }
}
