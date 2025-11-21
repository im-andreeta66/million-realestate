using Million.RealEstate.Api.Dtos;
using Million.RealEstate.Api.Mappers;
using Million.RealEstate.Api.Repositories;

namespace Million.RealEstate.Api.Services
{
    public class PropertyTraceService : IPropertyTraceService
    {
        private readonly IPropertyTraceRepository _repository;

        public PropertyTraceService(IPropertyTraceRepository repository)
        {
            _repository = repository;
        }

        public async Task<IReadOnlyList<PropertyTraceDto>> GetByPropertyIdAsync(string idProperty)
        {
            var traces = await _repository.GetByPropertyIdAsync(idProperty);
            return traces.Select(PropertyTraceMapper.ToDto).ToList();
        }
    }
}
