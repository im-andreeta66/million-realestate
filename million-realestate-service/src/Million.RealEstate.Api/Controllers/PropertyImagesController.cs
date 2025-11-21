using Microsoft.AspNetCore.Mvc;
using Million.RealEstate.Api.Dtos;
using Million.RealEstate.Api.Services;

namespace Million.RealEstate.Api.Controllers
{
    [ApiController]
    [Route("api/properties/{idProperty}/images")]
    public class PropertyImagesController : ControllerBase
    {
        private readonly IPropertyImageService _service;

        public PropertyImagesController(IPropertyImageService service)
        {
            _service = service;
        }

        [HttpGet]
        [ProducesResponseType(typeof(IReadOnlyList<PropertyImageDto>), StatusCodes.Status200OK)]
        public async Task<IActionResult> GetByProperty(string idProperty)
        {
            var result = await _service.GetByPropertyIdAsync(idProperty);
            return Ok(result);
        }
    }
}
