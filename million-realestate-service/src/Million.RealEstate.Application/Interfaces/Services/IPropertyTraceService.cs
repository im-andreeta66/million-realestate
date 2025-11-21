using Million.RealEstate.Api.Dtos;

namespace Million.RealEstate.Api.Services
{
    public interface IPropertyTraceService
    {
        Task<IReadOnlyList<PropertyTraceDto>> GetByPropertyIdAsync(string idProperty);
    }
}
