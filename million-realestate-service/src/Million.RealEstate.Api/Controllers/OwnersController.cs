using Microsoft.AspNetCore.Mvc;
using Million.RealEstate.Api.Dtos;
using Million.RealEstate.Api.Services;

namespace Million.RealEstate.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OwnersController : ControllerBase
    {
        private readonly IOwnerService _service;

        public OwnersController(IOwnerService service)
        {
            _service = service;
        }

        [HttpGet]
        [ProducesResponseType(typeof(IReadOnlyList<OwnerDto>), StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAll()
        {
            var result = await _service.GetAllAsync();
            return Ok(result);
        }

        [HttpGet("{idOwner}")]
        [ProducesResponseType(typeof(OwnerDto), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> GetById(string idOwner)
        {
            var owner = await _service.GetByIdAsync(idOwner);
            if (owner is null) return NotFound();

            return Ok(owner);
        }
    }
}
