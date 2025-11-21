using Million.RealEstate.Api.Dtos;
using Million.RealEstate.Api.Mappers;
using Million.RealEstate.Api.Repositories;

namespace Million.RealEstate.Api.Services
{
    public class PropertyImageService : IPropertyImageService
    {
        private readonly IPropertyImageRepository _repository;

        public PropertyImageService(IPropertyImageRepository repository)
        {
            _repository = repository;
        }

        public async Task<IReadOnlyList<PropertyImageDto>> GetByPropertyIdAsync(string idProperty)
        {
            var images = await _repository.GetByPropertyIdAsync(idProperty);
            return images.Select(PropertyImageMapper.ToDto).ToList();
        }
    }
}
