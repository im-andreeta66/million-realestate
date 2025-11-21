using Million.RealEstate.Api.Dtos;

namespace Million.RealEstate.Api.Services
{
    public interface IPropertyImageService
    {
        Task<IReadOnlyList<PropertyImageDto>> GetByPropertyIdAsync(string idProperty);
    }
}
