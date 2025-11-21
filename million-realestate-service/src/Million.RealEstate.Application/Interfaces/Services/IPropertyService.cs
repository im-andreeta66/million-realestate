using Million.RealEstate.Api.Dtos;

namespace Million.RealEstate.Api.Services
{
    public interface IPropertyService
    {
        Task<IReadOnlyList<PropertyDto>> SearchAsync(
            string? name,
            string? address,
            decimal? minPrice,
            decimal? maxPrice,
            int? page = 1,
            int? pageSize = 10);

        Task<PropertyDto?> GetByIdAsync(string id);
    }
}
