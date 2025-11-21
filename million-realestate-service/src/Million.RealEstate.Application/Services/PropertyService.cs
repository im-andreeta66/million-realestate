using Million.RealEstate.Api.Dtos;
using Million.RealEstate.Api.Mappers;
using Million.RealEstate.Api.Repositories;

namespace Million.RealEstate.Api.Services
{
    public class PropertyService : IPropertyService
    {
        private readonly IPropertyRepository _repository;

        public PropertyService(IPropertyRepository repository)
        {
            _repository = repository;
        }

        public async Task<IReadOnlyList<PropertyDto>> SearchAsync(
            string? name,
            string? address,
            decimal? minPrice,
            decimal? maxPrice,
            int? page = null,
            int? pageSize = null)
        {
            if (minPrice.HasValue && maxPrice.HasValue && minPrice > maxPrice)
            {
                throw new ArgumentException("Min price cannot be greater than max price.");
            }

            var normalizedPage = page ?? 1;
            var normalizedPageSize = pageSize ?? 10;

            if (normalizedPage < 1) normalizedPage = 1;
            if (normalizedPageSize < 1) normalizedPageSize = 10;
            if (normalizedPageSize > 50) normalizedPageSize = 50; 

            var properties = await _repository.SearchAsync(
                name,
                address,
                minPrice,
                maxPrice,
                normalizedPage,
                normalizedPageSize);

            return properties.Select(PropertyMapper.ToDto).ToList();
        }

        public async Task<PropertyDto?> GetByIdAsync(string id)
        {
            var property = await _repository.GetByIdAsync(id);
            return property is null ? null : PropertyMapper.ToDto(property);
        }
    }
}
