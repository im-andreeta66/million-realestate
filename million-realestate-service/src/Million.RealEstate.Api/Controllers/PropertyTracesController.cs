using Microsoft.AspNetCore.Mvc;
using Million.RealEstate.Api.Dtos;
using Million.RealEstate.Api.Services;

namespace Million.RealEstate.Api.Controllers
{
    [ApiController]
    [Route("api/properties/{idProperty}/traces")]
    public class PropertyTracesController : ControllerBase
    {
        private readonly IPropertyTraceService _service;

        public PropertyTracesController(IPropertyTraceService service)
        {
            _service = service;
        }

        [HttpGet]
        [ProducesResponseType(typeof(IReadOnlyList<PropertyTraceDto>), StatusCodes.Status200OK)]
        public async Task<IActionResult> GetByProperty(string idProperty)
        {
            var result = await _service.GetByPropertyIdAsync(idProperty);
            return Ok(result);
        }
    }
}
