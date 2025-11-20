using Million.RealEstate.Api.Dtos;

namespace Million.RealEstate.Api.Services
{
    public interface IPropertyService
    {
        Task<IReadOnlyList<PropertyDto>> SearchAsync(
            string? name,
            string? address,
            decimal? minPrice,
            decimal? maxPrice);

        Task<PropertyDto?> GetByIdAsync(string id);
    }
}
