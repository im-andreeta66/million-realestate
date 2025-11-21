using Million.RealEstate.Api.Dtos;

namespace Million.RealEstate.Api.Services
{
    public interface IOwnerService
    {
        Task<IReadOnlyList<OwnerDto>> GetAllAsync();
        Task<OwnerDto?> GetByIdAsync(string idOwner);
    }
}
