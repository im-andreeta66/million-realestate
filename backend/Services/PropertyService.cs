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
            decimal? maxPrice)
        {
            if (minPrice.HasValue && maxPrice.HasValue && minPrice > maxPrice)
            {
                throw new ArgumentException("Min price cannot be greater than max price.");
            }

            var properties = await _repository.SearchAsync(name, address, minPrice, maxPrice);
            return properties.Select(PropertyMapper.ToDto).ToList();
        }

        public async Task<PropertyDto?> GetByIdAsync(string id)
        {
            var property = await _repository.GetByIdAsync(id);
            return property is null ? null : PropertyMapper.ToDto(property);
        }
    }
}
