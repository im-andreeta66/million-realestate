using Million.RealEstate.Api.Domain;

namespace Million.RealEstate.Api.Repositories
{
    public interface IPropertyImageRepository
    {
        Task<IReadOnlyList<PropertyImage>> GetByPropertyIdAsync(string idProperty);
    }
}
