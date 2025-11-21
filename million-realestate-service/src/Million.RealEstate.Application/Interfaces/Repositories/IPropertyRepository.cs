using Million.RealEstate.Api.Domain;

namespace Million.RealEstate.Api.Repositories
{
    public interface IPropertyRepository
    {
        Task<IReadOnlyList<Property>> SearchAsync(
            string? name,
            string? address,
            decimal? minPrice,
            decimal? maxPrice,
            int page,
            int pageSize );

        Task<Property?> GetByIdAsync(string id);
    }
}
